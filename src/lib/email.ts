// Excludes characters with meaning in a mailto: URL or an address list (? & # % , ; ...),
// which would let a submitted address add recipients such as ?bcc=.
const PART = String.raw`[^\s@?&#%,;:<>()\[\]\\"/=.]+`;
const LEAD_EMAIL = new RegExp(`^${PART}(?:\\.${PART})*@${PART}(?:\\.${PART})+$`);

export function isValidLeadEmail(value: string): boolean {
  return LEAD_EMAIL.test(value);
}
