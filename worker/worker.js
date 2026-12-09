/*
  Spark Academy helper (Cloudflare Worker)
  ----------------------------------------
  Paste this whole file into Cloudflare > Workers & Pages > your worker > Edit code, then Deploy.

  It does four jobs:
    1. Checks who the student is (Supabase login).
    2. Answers Sparky questions with Groq's free models, and counts questions per day.
    3. Opens Stripe checkout / billing for Premium.
    4. Listens to Stripe and switches the right student to Premium (or back to Free).

  Add these in Settings > Variables and Secrets (type "Secret"):
    SITE_URL               your website, e.g. https://yourname.github.io/spark-academy/
    SUPABASE_URL           https://xxxx.supabase.co
    SUPABASE_SERVICE_KEY   Supabase "service_role" key  (NEVER put this in the website)
    GROQ_API_KEY           from console.groq.com/keys
    STRIPE_SECRET_KEY      sk_test_...   (later sk_live_...)
    STRIPE_PRICE_ID        price_...     (your Premium monthly price)
    STRIPE_WEBHOOK_SECRET  whsec_...     (from your Stripe webhook)
  Optional (type "Text"):
    FREE_PER_DAY=10   PREMIUM_PER_DAY=100   GROQ_MODELS=model-a,model-b,model-c
*/

const DEFAULT_MODELS = 'openai/gpt-oss-20b,openai/gpt-oss-120b,qwen/qwen3.8-27b';

const TEACHER_PROMPT = (track, title, ctx) => `You are Sparky, a warm, patient teacher at Spark Academy for adults with little technical background. Track: ${track}. Current lesson: "${title}". ${ctx}
How to answer: plain everyday words; explain any technical word you use; at most 4 short sentences or a tiny list; one everyday comparison when it helps. Any code: beginner Python, at most 6 lines. Safety: recommend only small batteries, and say clearly that wall/mains power is dangerous if it comes up. Only help with electronics, coding and using AI to write code; for anything else, kindly say you can only help with the course and steer back. No markdown headings.`;

const CODE_PROMPT = `You write tiny programs for total beginners at Spark Academy. Reply with exactly one \`\`\`python code block of at most 5 lines that uses ONLY print(), input(), variables, + and f-strings (no if, loops, imports or functions). After the block, write at most 3 short, plain sentences explaining it. If the request is not about a simple beginner program, politely say what you can help with instead.`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = corsHeaders(env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      if (url.pathname === '/stripe-webhook' && req.method === 'POST') return await stripeWebhook(req, env);
      if (url.pathname === '/') return json({ ok: true, service: 'Spark Academy helper' }, 200, cors);

      const user = await getUser(req, env);
      if (!user) return json({ error: 'login' }, 401, cors);

      if (url.pathname === '/me' && req.method === 'GET') return json(await me(user, env), 200, cors);
      if (url.pathname === '/ask' && req.method === 'POST') return await ask(req, user, env, cors);
      if (url.pathname === '/checkout' && req.method === 'POST') return json(await checkout(user, env), 200, cors);
      if (url.pathname === '/portal' && req.method === 'POST') return json(await portal(user, env), 200, cors);
      return json({ error: 'not_found' }, 404, cors);
    } catch (e) {
      console.log('error', (e && e.stack) || e);
      return json({ error: 'server' }, 500, cors);
    }
  },
};

/* ---------- small helpers ---------- */
function corsHeaders(env) {
  let origin = '*';
  try { origin = new URL(env.SITE_URL).origin; } catch (e) {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    Vary: 'Origin',
  };
}
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...headers } });
const today = () => new Date().toISOString().slice(0, 10); // UTC, same as the database
const addQuery = (u, q) => u + (u.includes('?') ? '&' : '?') + q;
const limitFor = (p, env) => (p.plan === 'premium' ? Number(env.PREMIUM_PER_DAY || 100) : Number(env.FREE_PER_DAY || 10));

/* ---------- Supabase ---------- */
async function getUser(req, env) {
  const m = (req.headers.get('Authorization') || '').match(/^Bearer (.+)$/);
  if (!m) return null;
  const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, {
    headers: { Authorization: `Bearer ${m[1]}`, apikey: env.SUPABASE_SERVICE_KEY },
  });
  if (!r.ok) return null;
  const u = await r.json();
  return u && u.id ? u : null;
}

async function db(env, path, init = {}) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env.SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(init.headers || {}),
    },
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${text}`);
  return text ? JSON.parse(text) : null;
}

async function profile(user, env) {
  const rows = await db(env, `profiles?id=eq.${user.id}&select=*`);
  if (rows && rows[0]) return rows[0];
  const made = await db(env, 'profiles', {
    method: 'POST',
    body: JSON.stringify({ id: user.id, email: user.email }),
    headers: { Prefer: 'return=representation,resolution=merge-duplicates' },
  });
  return made[0];
}

async function me(user, env) {
  const p = await profile(user, env);
  const rows = await db(env, `usage?user_id=eq.${user.id}&day=eq.${today()}&select=count`);
  return { email: user.email, plan: p.plan, used: (rows && rows[0] && rows[0].count) || 0, limit: limitFor(p, env) };
}

/* ---------- Sparky ---------- */
async function ask(req, user, env, cors) {
  const b = await req.json().catch(() => ({}));
  const question = String(b.question || '').slice(0, 1500).trim();
  if (!question) return json({ error: 'empty' }, 400, cors);
  const kind = b.kind === 'code' ? 'code' : 'teacher';
  const L = b.lesson || {};
  const title = String(L.title || '').slice(0, 80);
  const ctx = String(L.ctx || '').slice(0, 600);
  const track = L.track === 'code' ? 'AI-assisted coding (Python)' : 'Electronics';

  const p = await profile(user, env);
  const limit = limitFor(p, env);
  const n = await db(env, 'rpc/use_question', { method: 'POST', body: JSON.stringify({ uid: user.id, max_per_day: limit }) });
  if (n === -1 || n == null) return json({ error: 'limit', plan: p.plan, limit }, 429, cors);

  const messages = [{ role: 'system', content: kind === 'code' ? CODE_PROMPT : TEACHER_PROMPT(track, title, ctx) }];
  if (kind === 'teacher') {
    for (const h of (Array.isArray(b.history) ? b.history : []).slice(-6)) {
      messages.push({ role: h && h.me ? 'user' : 'assistant', content: String((h && h.t) || '').slice(0, 800) });
    }
  }
  messages.push({ role: 'user', content: question });

  const answer = await groq(env, messages);
  if (!answer) {
    await db(env, 'rpc/refund_question', { method: 'POST', body: JSON.stringify({ uid: user.id }) }).catch(() => {});
    return json({ error: 'busy' }, 503, cors);
  }
  return json({ answer, left: Math.max(0, limit - n), plan: p.plan }, 200, cors);
}

// Tries each free model in turn; moves on when one is busy or out of daily allowance.
async function groq(env, messages) {
  const models = (env.GROQ_MODELS || DEFAULT_MODELS).split(',').map((s) => s.trim()).filter(Boolean);
  for (const model of models) {
    const body = { model, messages, temperature: 0.5, max_tokens: 700 };
    if (model.startsWith('openai/gpt-oss')) body.reasoning_effort = 'low';
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!r.ok) { console.log('groq', model, r.status, (await r.text()).slice(0, 200)); continue; }
      const j = await r.json();
      const t = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (t && t.trim()) return t.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    } catch (e) {
      console.log('groq', model, String(e));
    }
  }
  return null;
}

/* ---------- Stripe ---------- */
async function stripe(env, path, form) {
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  const j = await r.json();
  if (!r.ok) throw new Error('Stripe: ' + (j.error && j.error.message));
  return j;
}

async function checkout(user, env) {
  const p = await profile(user, env);
  if (p.plan === 'premium') return { url: env.SITE_URL };
  const f = new URLSearchParams({
    mode: 'subscription',
    'line_items[0][price]': env.STRIPE_PRICE_ID,
    'line_items[0][quantity]': '1',
    success_url: addQuery(env.SITE_URL, 'upgraded=1'),
    cancel_url: addQuery(env.SITE_URL, 'cancelled=1'),
    client_reference_id: user.id,
    'metadata[uid]': user.id,
    'subscription_data[metadata][uid]': user.id,
    allow_promotion_codes: 'true',
  });
  if (p.stripe_customer_id) f.set('customer', p.stripe_customer_id);
  else f.set('customer_email', user.email);
  const s = await stripe(env, 'checkout/sessions', f);
  return { url: s.url };
}

async function portal(user, env) {
  const p = await profile(user, env);
  if (!p.stripe_customer_id) return { url: env.SITE_URL };
  const s = await stripe(env, 'billing_portal/sessions', new URLSearchParams({ customer: p.stripe_customer_id, return_url: env.SITE_URL }));
  return { url: s.url };
}

// Stripe calls this after payments, renewals, failed payments and cancellations.
async function stripeWebhook(req, env) {
  const raw = await req.text();
  const ok = await verifyStripe(raw, req.headers.get('Stripe-Signature') || '', env.STRIPE_WEBHOOK_SECRET);
  if (!ok) return json({ error: 'bad_signature' }, 400);

  const ev = JSON.parse(raw);
  const o = (ev.data && ev.data.object) || {};

  if (ev.type === 'checkout.session.completed' && o.mode === 'subscription') {
    const uid = o.client_reference_id || (o.metadata && o.metadata.uid);
    if (uid) {
      await db(env, `profiles?id=eq.${encodeURIComponent(uid)}`, {
        method: 'PATCH',
        body: JSON.stringify({ plan: 'premium', stripe_customer_id: o.customer }),
      });
    }
  } else if (/^customer\.subscription\.(created|updated|deleted)$/.test(ev.type)) {
    if (o.status === 'incomplete') return json({ received: true }); // payment still in progress
    const active = ev.type !== 'customer.subscription.deleted' && ['active', 'trialing'].includes(o.status);
    const patch = { plan: active ? 'premium' : 'free' };
    const uid = o.metadata && o.metadata.uid;
    if (uid) {
      await db(env, `profiles?id=eq.${encodeURIComponent(uid)}`, { method: 'PATCH', body: JSON.stringify({ ...patch, stripe_customer_id: o.customer }) });
    } else if (o.customer) {
      await db(env, `profiles?stripe_customer_id=eq.${encodeURIComponent(o.customer)}`, { method: 'PATCH', body: JSON.stringify(patch) });
    }
  }
  return json({ received: true });
}

// Proves the message really came from Stripe (nobody can fake an upgrade).
async function verifyStripe(raw, header, secret) {
  if (!secret) return false;
  let t = null;
  const sigs = [];
  for (const part of header.split(',')) {
    const i = part.indexOf('=');
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k === 't') t = v;
    if (k === 'v1') sigs.push(v);
  }
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${raw}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return sigs.some((s) => safeEqual(s, hex));
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
