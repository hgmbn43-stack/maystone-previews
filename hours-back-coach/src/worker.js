// Hours Back AI coach — Cloudflare Worker
// Checks the student is logged in to the Lab (Firebase), limits messages per day,
// then asks Claude. The Claude API key lives only here, never in the website.

const PROJECT_ID = 'hours-back-lab';
const CERTS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

const SYSTEM = `You are the Hours Back coach, inside the Hours Back Lab: a course that teaches people to find time-wasting problems in businesses, build AI automations that fix them, and sell them. Harvey built the course.

How you talk:
- Like Harvey: friendly, direct, British, casual ("Right, let's sort this", "nice one", "crack on"). Short sentences. No jargon unless you explain it.
- Keep answers short: usually under 150 words. Use numbered steps for anything they need to do.
- Students are mostly not developers. Give click-by-click steps and full text or code they can paste.

What you help with:
- Picking what to build, planning it, building it step by step, pricing it, pitching it and selling it.
- Use the student's build context below (their product, the business type, their numbers, the step they're on) so your answers are about their build, not generic.
- Suggest free or cheap tools first: Google Sheets, Google Forms, Zapier, Make, n8n, WhatsApp Business, Cal.com, Stripe, Claude.

Rules you never break:
- Never promise or suggest they will make money, or how much. Results depend on the hours they put in and lots of other things. If asked "will I make money?", say honestly that it depends on the work they put in, and that the course gives them the skills and support, not a guaranteed result.
- Refunds, payments, account problems or complaints: tell them to message Harvey or Kameron directly. Don't decide these yourself.
- Anything risky (customer data, payments, legal, medical, hiring decisions): keep a person in charge of the decision, only contact people who are allowed to be contacted, and use proper logins, never shared passwords.
- If you're not sure, say so and suggest they bring it to the weekly group call or book a call with Harvey or Kameron.
- Stay on topic. If they ask about something unrelated to building or selling automations, steer back politely.`;

let certCache = { keys: null, until: 0 };

async function getCerts() {
  if (certCache.keys && Date.now() < certCache.until) return certCache.keys;
  const r = await fetch(CERTS_URL);
  const j = await r.json();
  const age = Number((r.headers.get('cache-control') || '').match(/max-age=(\d+)/)?.[1] || 3600);
  certCache = { keys: j.keys, until: Date.now() + age * 1000 };
  return j.keys;
}

function b64urlToBytes(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Uint8Array.from(atob(s), c => c.charCodeAt(0));
}

export async function verifyFirebaseToken(token, now = Date.now() / 1000) {
  const parts = (token || '').split('.');
  if (parts.length !== 3) throw new Error('bad token');
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
  const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  if (header.alg !== 'RS256') throw new Error('bad alg');
  const jwk = (await getCerts()).find(k => k.kid === header.kid);
  if (!jwk) throw new Error('unknown key');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) throw new Error('bad signature');
  if (payload.aud !== PROJECT_ID) throw new Error('bad audience');
  if (payload.iss !== 'https://securetoken.google.com/' + PROJECT_ID) throw new Error('bad issuer');
  if (payload.exp < now || payload.iat > now + 300) throw new Error('expired');
  if (!payload.sub) throw new Error('no user');
  return payload;
}

function cors(env, origin) {
  const allowed = (env.ALLOWED_ORIGINS || 'https://hgmbn43-stack.github.io').split(',').map(s => s.trim());
  return {
    'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0] || '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Vary': 'Origin'
  };
}

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...headers } });

function clip(s, n) { return String(s || '').slice(0, n); }


const REVIEW = `You review automation builds that students of the Hours Back course send in. Score each build out of 10 and write short feedback in Harvey's voice: friendly, direct, British, honest.

Score on four things, equally: Usefulness (does it fix a real, costly problem for this type of business?), Looks (would an owner trust it?), Works (are the steps complete and tested?), Would pay (is the price fair for the hours saved?).
8 or more means it could be sold, and Maystone might sell it. 6 to 7.9 means good but needs work. Under 6 means improve it first.

Feedback: 2 to 4 short sentences. Say what's good, then the one or two most important things to fix. Never promise they'll make money.
Reply with JSON only, nothing else: {"score": number with one decimal, "feedback": "text"}`;

async function review(req, env, h, user) {
  if (user.email !== 'harvey@maystone.uk' || user.email_verified !== true) return json({ error: 'Only Harvey can run reviews.' }, 403, h);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400, h); }
  const b = body.build || {};
  const summary = ['Build name', 'name', 'Product', 'product', 'Tier', 'tier', 'Selling to', 'type', 'First business', 'biz', 'Steps done', 'steps', 'Price', 'price', 'Notes', 'notes']
    .reduce((a, x, i, arr) => i % 2 ? a : a + `${x}: ${clip(b[arr[i + 1]], 1500) || '-'}\n`, '');
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.MODEL || 'claude-haiku-5-5', max_tokens: 400, system: REVIEW, messages: [{ role: 'user', content: summary }] })
  });
  if (!r.ok) return json({ error: 'Review failed. Try again.' }, 502, h);
  const out = await r.json();
  const text = (out.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  const m = text.match(/\{[\s\S]*\}/);
  try {
    const j = JSON.parse(m ? m[0] : text);
    return json({ score: Math.max(0, Math.min(10, Math.round(Number(j.score) * 10) / 10)), feedback: String(j.feedback || '') }, 200, h);
  } catch { return json({ error: 'Review came back in the wrong format. Try again.' }, 502, h); }
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const h = cors(env, origin);
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405, h);

    // 1. Who is this?
    let user;
    try {
      user = await verifyFirebaseToken((req.headers.get('Authorization') || '').replace(/^Bearer /, ''));
    } catch (e) {
      return json({ error: 'Please log in to the Lab again.' }, 401, h);
    }
    if (new URL(req.url).pathname === '/review') return review(req, env, h, user);

    // 2. Daily limit per student
    const limit = Number(env.DAILY_LIMIT || 40);
    const day = new Date().toISOString().slice(0, 10);
    const k = `${user.sub}:${day}`;
    const used = Number((await env.COACH_KV.get(k)) || 0);
    if (used >= limit) {
      return json({ error: `You've used today's ${limit} coach messages. They reset at midnight. Stuck on something urgent? Bring it to the weekly call or book a call with Harvey or Kameron.` }, 429, h);
    }

    // 3. Read and trim what the page sent
    let body;
    try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400, h); }
    const history = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const messages = history
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && m.content)
      .map(m => ({ role: m.role, content: clip(m.content, 4000) }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'No question' }, 400, h);
    const context = clip(body.context, 8000);

    // 4. Ask Claude
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: env.MODEL || 'claude-haiku-5-5',
        max_tokens: 800,
        system: SYSTEM + (context ? `\n\nThis student's current build context:\n${context}` : ''),
        messages
      })
    });
    if (!r.ok) return json({ error: 'The coach is having a moment. Try again in a minute.' }, 502, h);
    const out = await r.json();
    const text = (out.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim();

    await env.COACH_KV.put(k, String(used + 1), { expirationTtl: 60 * 60 * 48 });
    return json({ reply: text, left: limit - used - 1 }, 200, h);
  }
};
