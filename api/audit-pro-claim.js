// Claim the Domain Audit first-month Pro offer.
//
// POST { token } -> { checkoutUrl }  (report-page button)
// GET  ?token=   -> 303 to Stripe Checkout (link in the 7-day email)
//
// The paid audit token is the access control, same as the report page.
import { validToken } from '../server/app/one-time.js';
import { startAuditProClaim } from '../server/app/audit-pro-offer.js';
import { config } from '../server/app/config.js';
import { createRateLimiter } from '../server/rate-limit.js';
import { json, checkOrigin, clientIp, readJson, methodNotAllowed } from '../server/http.js';

const perMinute = createRateLimiter({ limit: 8, windowMs: 60_000 });
const perHour = createRateLimiter({ limit: 30, windowMs: 60 * 60_000 });

function limited(request) {
  const ip = clientIp(request);
  for (const limiter of [perMinute, perHour]) {
    const rl = limiter(ip);
    if (!rl.allowed) return rl;
  }
  return null;
}

export async function POST(request) {
  if (!checkOrigin(request)) return json(403, { error: 'Requests from this origin are not allowed.' });
  const rl = limited(request);
  if (rl) return json(429, { error: 'Too many requests. Please wait a few minutes and try again.' }, { 'Retry-After': String(rl.retryAfter) });
  if (!process.env.DATABASE_URL) return json(503, { error: 'Checkout is not configured yet. Please contact support.' });
  const body = await readJson(request, 4096);
  const token = typeof body?.token === 'string' ? body.token.trim().toLowerCase() : '';
  if (!validToken(token)) return json(404, { error: 'Report not found.' });
  const result = await startAuditProClaim(token);
  return json(result.status, result.body);
}

export async function GET(request) {
  const rl = limited(request);
  const token = (new URL(request.url).searchParams.get('token') || '').trim().toLowerCase();
  const report = `${config().appUrl}/report${validToken(token) ? `?token=${token}` : ''}`;
  if (rl) return Response.redirect(report, 303);
  if (!validToken(token) || !process.env.DATABASE_URL) return Response.redirect(report, 303);
  const result = await startAuditProClaim(token);
  if (result.status === 200 && result.body.checkoutUrl) return Response.redirect(result.body.checkoutUrl, 303);
  return Response.redirect(report, 303);
}

export function PUT() {
  return methodNotAllowed('GET, POST');
}
