-- $79 Domain Audit buyers: first month of AccessBell Pro included.
--
-- Run once in Supabase: Dashboard -> SQL Editor -> paste this file -> Run.
-- Safe to re-run. NEVER apply from an agent run: a human runs this file.
--
-- Columns on app.one_time_purchases:
-- - delivered_at: set when a Domain Audit report is marked ready. The 7-day
--   follow-up waits until this timestamp (or paid_at if it is still null).
-- - pro_offer_claimed_at: set when the buyer completes the 30-day Pro
--   checkout that this offer starts. A claimed audit cannot claim again.
-- - pro_offer_checkout_session_id: the Stripe Checkout Session that claimed it.

alter table app.one_time_purchases
  add column if not exists delivered_at timestamptz;

alter table app.one_time_purchases
  add column if not exists pro_offer_claimed_at timestamptz;

alter table app.one_time_purchases
  add column if not exists pro_offer_checkout_session_id text;

create index if not exists one_time_purchases_audit_offer_followup_idx
  on app.one_time_purchases (delivered_at)
  where product = 'domain_audit' and status = 'paid' and pro_offer_claimed_at is null;

-- Existing ready audits: treat paid_at as the delivery time so the follow-up
-- delay still has a start. New audits overwrite this when the report is stored.
update app.one_time_purchases
   set delivered_at = coalesce(delivered_at, paid_at)
 where product = 'domain_audit'
   and status = 'paid'
   and delivery = 'ready'
   and delivered_at is null;
