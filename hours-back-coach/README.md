# Hours Back AI coach

Small server that sits between the Lab and Claude. It checks the student is logged in, limits them to 40 coach messages a day, and keeps the Claude API key secret.

## Set it up (about 15 minutes, Harvey)

1. **Claude API key.** Go to console.anthropic.com, sign in, add a payment method, set a monthly spend limit (start with £30), then create an API key. Copy it.
2. **Cloudflare account.** Sign up free at dash.cloudflare.com. The free plan covers 100,000 requests a day.
3. In a terminal, inside this folder:
   ```
   npx wrangler login
   npx wrangler kv namespace create COACH_KV
   ```
   Paste the `id` it prints into `wrangler.toml` where it says `PASTE_KV_ID_HERE`.
4. Add the API key as a secret (paste it when asked, it never goes in a file):
   ```
   npx wrangler secret put ANTHROPIC_API_KEY
   ```
5. Deploy:
   ```
   npx wrangler deploy
   ```
   It prints a link like `https://hours-back-coach.YOURNAME.workers.dev`.
6. Put that link in the Lab's `firebase-config.js` as `COACH_URL`. Until then the Lab uses the built-in example answers.

## Costs
Runs on Claude Haiku. A coach reply costs roughly a fraction of a penny to a penny. 40 messages a day per student is the cap. Change `DAILY_LIMIT` in `wrangler.toml` to raise or lower it. Keep the spend limit set in the Anthropic console.
