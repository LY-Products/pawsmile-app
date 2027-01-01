/** Escape spreadsheet formula prefixes, including hidden leading whitespace/control characters. */
export function csvCell(value: string): string {
  const safe = /^[\s\u0000-\u001f\u007f\u200b-\u200d\u2060\ufeff]*[=+\-@]/u.test(value) || /^[\t\r\n]/.test(value) ? `'${value}` : value
  return `"${safe.replace(/"/g, '""')}"`
}
