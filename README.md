# Spark Academy: setup guide

This folder is your whole academy:

| Folder | What it is | Where it goes |
|---|---|---|
| `docs/` | The website students see (`index.html`) and its settings (`config.js`) | GitHub Pages (free) |
| `worker/worker.js` | The "helper": checks logins, runs Sparky, handles payments | Cloudflare Workers (free) |
| `supabase/schema.sql` | The database: students, Free/Premium plan, questions used | Supabase (free) |

**How it fits together:** Student logs in (Supabase) → asks Sparky → the helper checks their plan and daily limit → asks Groq's free AI → answers. When they pay (Stripe), Stripe tells the helper, which switches **only that student** to Premium.

**Cost to run:** GitHub, Cloudflare, Supabase, Groq and Resend all have free plans. Stripe only takes a fee on each payment. Check each service's pricing page for current limits.

> **Golden rule:** secret keys (Supabase `service_role`, Stripe `sk_…`, `whsec_…`, Groq) go **only** into Cloudflare's secret settings. Never put them in `config.js` or on GitHub.

Set it up in this order. Allow about 1–2 hours. Keep a notepad open to collect the values marked 📋.

---

## Step 1: Put the website on GitHub Pages

1. Create a free account at github.com.
2. Click **New repository**. Name it `spark-academy` and set it to **Public**. Create it.
3. Click **Add file → Upload files**, drag in **everything in this folder** (keep the folders), then **Commit**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/docs**. Save.
5. After 1–2 minutes your site is live at `https://YOUR-NAME.github.io/spark-academy/`.
   📋 **SITE_URL**: copy this address exactly, including the `/` at the end.

The site already works now in **demo mode**: all lessons, quick questions and "Check with ChatGPT", but no logins yet.

## Step 2: Create the database (Supabase)

1. Create a free account at supabase.com → **New project**. Pick a region close to your students.
2. Open **SQL Editor → New query**, paste all of `supabase/schema.sql` and press **Run**. It should say *Success*.
3. Open **Project Settings → API** (or *API Keys*):
   📋 **SUPABASE_URL**: the Project URL, like `https://abcd1234.supabase.co`
   📋 **SUPABASE_ANON_KEY**: the `anon` / publishable key (safe for the website)
   📋 **SUPABASE_SERVICE_KEY**: the `service_role` / secret key (**secret**, for the helper only)
4. Open **Authentication → URL Configuration**:
   - **Site URL**: your SITE_URL
   - **Redirect URLs**: add your SITE_URL too
5. Make sure **Authentication → Sign In / Providers → Email** is enabled. Students log in with a magic link, so there are no passwords to forget.

## Step 3: Set up login emails (required for real students)

Supabase's built-in email is only meant for testing. It sends very few emails, and may only send to your own team's addresses. For real students:

1. Create a free account at resend.com (or any email service that gives you SMTP settings) and follow its steps to add your domain.
2. In Supabase: **Authentication → Emails → SMTP Settings → Enable custom SMTP**, and paste in the details from Resend.
3. Optional: edit the **Magic Link** email template so it says "Log in to Spark Academy".

## Step 4: Get the free AI key (Groq)

1. Sign up at console.groq.com (no card needed).
2. **API Keys → Create API Key**.
   📋 **GROQ_API_KEY** (**secret**)
3. Optional: check **Settings → Limits** to see your daily allowance per model.

## Step 5: Set up payments (Stripe), in TEST mode first

1. Create an account at stripe.com. Keep **Test mode** switched on for now.
2. **Product catalog → Add product**: name it "Spark Academy Premium", choose **Recurring**, **Monthly**, and set your price. Save.
   📋 **STRIPE_PRICE_ID**: on the product page, the price's ID looks like `price_…`
3. **Developers → API keys**:
   📋 **STRIPE_SECRET_KEY**: `sk_test_…` (**secret**)
4. **Settings → Billing → Customer portal**: click **Activate** / **Save**. This lets students cancel or change their card themselves.
5. You'll add the webhook in Step 7, once the helper has an address.

## Step 6: Create the helper (Cloudflare Worker)

1. Create a free account at cloudflare.com → **Workers & Pages → Create → Create Worker**. Name it `spark-helper` → **Deploy**.
2. Click **Edit code**, delete everything, paste all of `worker/worker.js`, then **Deploy**.
   📋 **WORKER_URL**: shown at the top, like `https://spark-helper.YOUR-NAME.workers.dev`
3. Go to **Settings → Variables and Secrets → Add**. Add each one as type **Secret**:

   | Name | Value |
   |---|---|
   | `SITE_URL` | from Step 1 |
   | `SUPABASE_URL` | from Step 2 |
   | `SUPABASE_SERVICE_KEY` | from Step 2 (service_role) |
   | `GROQ_API_KEY` | from Step 4 |
   | `STRIPE_SECRET_KEY` | from Step 5 |
   | `STRIPE_PRICE_ID` | from Step 5 |
   | `STRIPE_WEBHOOK_SECRET` | add after Step 7 |

   Optional, as type **Text**: `FREE_PER_DAY` (default 10) and `PREMIUM_PER_DAY` (default 100).
4. Open your WORKER_URL in a browser. You should see `{"ok":true,"service":"Spark Academy helper"}`.

## Step 7: Connect Stripe to the helper (this does the automatic unlocking)

1. Stripe → **Developers → Webhooks → Add endpoint** (or *Add destination*).
2. **Endpoint URL**: your WORKER_URL + `/stripe-webhook`, for example `https://spark-helper.YOUR-NAME.workers.dev/stripe-webhook`
3. **Events to send**:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Save, then reveal the **Signing secret**:
   📋 **STRIPE_WEBHOOK_SECRET**: `whsec_…` → add it in Cloudflare (Step 6.3) as a Secret.

## Step 8: Switch the website on

On GitHub, open `docs/config.js` → click the ✏️ pencil → fill in:

```js
SUPABASE_URL: "https://abcd1234.supabase.co",
SUPABASE_ANON_KEY: "your anon / publishable key",
WORKER_URL: "https://spark-helper.YOUR-NAME.workers.dev",
FREE_PER_DAY: 10,
PRICE_LABEL: "$9 / month"   // whatever price you set in Stripe
```

**Commit changes.** Wait about 1 minute, then refresh your site. A **Log in** button now appears in the yellow header.

## Step 9: Test everything (still in Stripe test mode)

1. Click **Log in**, enter your email, and click the link in the email. The header shows **Free**.
2. Ask Sparky a question. You get an answer and "9 Sparky questions left today".
3. Click **Upgrade** and pay with Stripe's test card `4242 4242 4242 4242`, any future date, any CVC.
4. You return to the site → "Welcome to Premium!" → the header shows **Premium**.
5. Click **Billing** → cancel the subscription in the Stripe page. Within a minute you're back to **Free**.
6. In Supabase → **Table Editor → profiles**, you can see each student and their plan.

If something fails: Cloudflare → your worker → **Logs** shows the error. Stripe → **Webhooks** shows whether each message was delivered.

## Step 10: Go live

1. In Stripe, switch off Test mode and complete account activation.
2. Recreate the product/price in **live** mode → update `STRIPE_PRICE_ID`.
3. Use the **live** secret key (`sk_live_…`) → update `STRIPE_SECRET_KEY`.
4. Add the same webhook in live mode → update `STRIPE_WEBHOOK_SECRET`.
5. Do one real small payment yourself, then refund it in Stripe.

---

## Everyday questions

- **Give someone Premium for free:** Supabase → Table Editor → `profiles` → change their `plan` to `premium`. Change it back to `free` to remove it.
- **Change the daily limits:** Cloudflare → Variables → `FREE_PER_DAY` / `PREMIUM_PER_DAY`. Also update `FREE_PER_DAY` in `config.js` so the page shows the right number.
- **When do questions reset?** Every day at midnight UTC (8 pm Atlantic Standard Time).
- **Free AI ran out for the day?** The helper automatically tries the next free model. If all are used up, students still get the "Check with ChatGPT" button. Once you have paying students, consider Groq's paid plan, which charges only for what you use.
- **Change the AI models:** Cloudflare → add a Text variable `GROQ_MODELS` with model IDs from console.groq.com, separated by commas.
- **Update lessons:** edit `docs/index.html` on GitHub and commit. The site updates in about a minute.

## What's free vs Premium right now

- **Free:** the Very basic level (both tracks), quick questions, "Check with ChatGPT", and 10 Sparky questions a day (this includes the AI code writer in the coding lessons).
- **Premium:** 100 Sparky questions a day, plus the Basic → Professional levels. Those are marked "coming soon" until their content is added.
