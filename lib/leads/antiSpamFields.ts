// Client-side half of lib/leads/spamCheck.ts. Both helpers work on the form's
// off-screen honeypot input (by id) and run outside render: markFormStarted from an
// effect when the form appears, antiSpamFields from the submit handler. Times come
// from the visitor's own clock, so clock skew against the server does not matter.

export function markFormStarted(honeypotId: string): void {
  const el = document.getElementById(honeypotId);
  if (el) el.dataset.startedAt = String(Date.now());
}

export function antiSpamFields(honeypotId: string) {
  const el = typeof document !== 'undefined' ? document.getElementById(honeypotId) : null;
  const input = el instanceof HTMLInputElement ? el : null;
  return {
    website_url: input?.value ?? '',
    // 0 when the stamp is missing (not hydrated yet): the server then skips the check.
    formStartedAt: Number(input?.dataset.startedAt ?? 0) || 0,
    formSubmittedAt: Date.now(),
  };
}
