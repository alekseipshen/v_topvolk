// Content filter for leads that humans or semi-automated tools submit by hand.
// Honeypot and time-trap stay as they are; this runs after them.
// Never drops a lead: it returns a verdict and the route marks the Telegram
// message "🚫 SPAM (filtered)" instead of the normal header.
//
// Canonical copy: /root/My-Digital-Brain/scripts/lead-spam-filter/leadSpamFilter.ts
// (test: test.ts next to it). Site repos carry an identical copy in lib/.

export type LeadInput = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

export type SpamVerdict = { spam: boolean; score: number; reasons: string[] };

// Phrases seen in the spam that arrived Nov-Dec 2026 (Antonov, FixTime, TopVolk, DP S-Line).
const PHRASES: RegExp[] = [
  /family office/i,
  /\b(synergy|partner with|backing (painting|construction|remodel)|pull .{0,20}revenue forward)\b/i,
  /\bwhat if you could (find|discover)\b/i,
  /\b(i|we) (built|designed|made) (you|a) (a )?new website\b/i,
  /\byour (current )?website looks like\b/i,
  /\b(cost|construction) estimat(e|ing|ion) (services?|llc|company)\b/i,
  /\btakeoffs?\b/i,
  /\b(license|licensing) de-identified\b/i,
  /\b(post|write) reviews\b/i,
  /\bGMB expert\b/i,
  /\b(i|we) own the domain\b/i,
  /\b(seo|backlinks?|guest post|lead generation) (services?|agency|package)\b/i,
];

const EMAIL_PATTERNS: RegExp[] = [
  /@team\.[a-z0-9-]+\.co$/i,     // family-office series: name@team.<word>.co
  /@zenvobird\.com$/i,
  /@(gogatherup|probidsinc|draftrise|tokenb[a-z]*)\.com$/i,
];

// Construction-estimating / bid vendors (TopVolk, Dec 2026). Their form message is only
// the "Service: X" default, so the address is the signal: highqestimation.com,
// pureestimating.john@gmail.com, probidsinc.com, draftrise.com. Tokens are long enough
// to miss ordinary names (bidwell@, takeo@ pass).
const VENDOR_EMAIL = /(estimat|take-?offs?|probid|bids?(inc|llc)|bidservices?|draftrise)/i;

// Phone numbers that repeat across the spam series. Digits only.
const PHONES = new Set(["6074639525", "3159368044", "9177687952", "3057207894"]);

const digits = (s = "") => s.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

export function checkLeadSpam(lead: LeadInput): SpamVerdict {
  const reasons: string[] = [];
  let score = 0;
  const text = `${lead.name ?? ""}\n${lead.message ?? ""}`;

  for (const re of PHRASES) {
    if (re.test(text)) { score += 2; reasons.push(`phrase: ${re.source}`); }
  }
  const email = (lead.email ?? "").trim();
  for (const re of EMAIL_PATTERNS) {
    if (re.test(email)) { score += 3; reasons.push(`email pattern: ${re.source}`); }
  }
  const vendor = email.match(VENDOR_EMAIL);
  if (vendor) { score += 3; reasons.push(`vendor email: ${vendor[0].toLowerCase()}`); }
  if (PHONES.has(digits(lead.phone))) { score += 3; reasons.push("repeat spam phone"); }

  // A sentence in the name field (Pure Estimating, "your reviews say..." spam).
  const name = (lead.name ?? "").trim();
  if (name.length > 60 || name.split(/\s+/).length > 6) { score += 3; reasons.push("text in name field"); }

  // Non-US phone on a US local-service form (e.g. 0109692514).
  const d = digits(lead.phone);
  if (d && (d.length !== 10 || /^[01]/.test(d))) { score += 1; reasons.push("non-US phone"); }

  // Generic service + long pitch is the common shape; alone it is not enough.
  if (/^(other|not specified)?$/i.test((lead.service ?? "").trim()) && (lead.message ?? "").length > 250) {
    score += 1; reasons.push("generic service + long message");
  }

  return { spam: score >= 3, score, reasons };
}
