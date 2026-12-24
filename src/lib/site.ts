export const site = {
  name: 'CoFun',
  email: 'info@cofun.nl',
} as const;

/** Organisations CoFun works with, linked in the footer. */
export const partners = [
  { name: 'Dynamic-IQ', url: 'https://dynamic-iq.nl/' },
  { name: 'De Interactie', url: 'https://deinteractie.nl/' },
  { name: 'Talent2Empower', url: 'https://talent2empower.nl/' },
] as const;

export function mailto(subject: string, body = ''): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);
  return `mailto:${site.email}?${query.join('&')}`;
}
