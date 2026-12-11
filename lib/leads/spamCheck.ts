// Silent spam filter for /api/submit-lead. Pure (no Next/Vercel imports) so it can be
// tested without sending anything. Ported from dp-appliance-site/lib/leads/spamCheck.ts.
//
// A rejected submission gets the same 200 a real one gets, so a bot learns nothing,
// but nothing is delivered (no Telegram, no webhook, no Postgres row).
//
// 1. Honeypot: `website_url`, an input hidden off-screen in both forms (aria-hidden,
//    tabIndex -1, autocomplete off). People never see it; form-filling bots do.
//    Named without "company"/"organization" so Chrome's autofill never fills it.
// 2. Fill time: the form sends `formStartedAt` (when the form mounted / the modal
//    opened) and `formSubmittedAt`, both from the visitor's own clock, so clock skew
//    does not matter. Under 3 seconds is a bot. Missing fields (pages cached before
//    this change) never block a lead.
// 3. Links: 3 or more http(s) URLs in the message text. Real requests carry none.

export const HONEYPOT_FIELD = 'website_url';
export const MIN_FILL_MS = 3000;
export const MAX_LINKS = 3;

/** Fields the anti-spam layer adds; stripped before a lead is delivered anywhere. */
export const ANTISPAM_FIELDS = [HONEYPOT_FIELD, 'formStartedAt', 'formSubmittedAt'] as const;

export type SpamReason = 'honeypot' | 'too_fast' | 'links';
export type SpamVerdict = { spam: false; fillMs: number | null } | { spam: true; reason: SpamReason; fillMs: number | null };

function toMs(v: unknown): number | null {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : null;
}

export function countLinks(text: unknown): number {
  return typeof text === 'string' ? (text.match(/https?:\/\//gi) ?? []).length : 0;
}

export function checkSpam(lead: Record<string, unknown>): SpamVerdict {
  const started = toMs(lead.formStartedAt);
  const submitted = toMs(lead.formSubmittedAt);
  const fillMs = started !== null && submitted !== null ? submitted - started : null;

  const hp = lead[HONEYPOT_FIELD];
  if (typeof hp === 'string' ? hp.trim() !== '' : hp !== undefined && hp !== null && hp !== false) {
    return { spam: true, reason: 'honeypot', fillMs };
  }
  // A negative value means a broken clock, not a bot: let it through.
  if (fillMs !== null && fillMs >= 0 && fillMs < MIN_FILL_MS) {
    return { spam: true, reason: 'too_fast', fillMs };
  }
  if (countLinks(lead.message) + countLinks(lead.issue) >= MAX_LINKS) {
    return { spam: true, reason: 'links', fillMs };
  }
  return { spam: false, fillMs };
}
