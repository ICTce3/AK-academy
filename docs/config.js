// Spark Academy settings. Fill these in during setup (README, step 6).
// Leave them blank and the site still works in "demo mode" (no logins, Sparky uses quick answers + ChatGPT).
// Everything here is SAFE to publish. Never put secret keys (service_role, Stripe sk_, Groq) in this file.
window.SPARK_CONFIG = {
  SUPABASE_URL: "https://djjtvvjrdmdfbvnftmow.supabase.co",          // e.g. "https://abcd1234.supabase.co"
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqanR2dmpyZG1kZmJ2bmZ0bW93Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3ODY2MDAsImV4cCI6MjExMjM2MjYwMH0.uoOwhIwEQFnDDXYhjjXTClk7DXgU76PdnqliqOeXjkU",     // Supabase > Project Settings > API keys > "anon" / publishable key
  WORKER_URL: "https://ak-academy-helper.ce3ict.workers.dev",            // e.g. "https://spark-helper.yourname.workers.dev"
  FREE_PER_DAY: 10,          // only shown to students; the real limit is FREE_PER_DAY in the helper
  PRICE_LABEL: "$9 CAD / month"            // shown on the Upgrade button, e.g. "$9 / month"; the real price is set in Stripe
};
