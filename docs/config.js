// Spark Academy settings. Fill these in during setup (README, step 6).
// Leave them blank and the site still works in "demo mode" (no logins, Sparky uses quick answers + ChatGPT).
// Everything here is SAFE to publish. Never put secret keys (service_role, Stripe sk_, Groq) in this file.
window.SPARK_CONFIG = {
  SUPABASE_URL: "",          // e.g. "https://abcd1234.supabase.co"
  SUPABASE_ANON_KEY: "",     // Supabase > Project Settings > API keys > "anon" / publishable key
  WORKER_URL: "",            // e.g. "https://spark-helper.yourname.workers.dev"
  FREE_PER_DAY: 10,          // only shown to students; the real limit is FREE_PER_DAY in the helper
  PRICE_LABEL: ""            // shown on the Upgrade button, e.g. "$9 / month"; the real price is set in Stripe
};
