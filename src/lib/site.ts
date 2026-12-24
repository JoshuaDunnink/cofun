export const site = {
  name: 'CoFun',
  email: 'info@cofun.nl',
} as const;

export function mailto(subject: string, body = ''): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);
  return `mailto:${site.email}?${query.join('&')}`;
}
