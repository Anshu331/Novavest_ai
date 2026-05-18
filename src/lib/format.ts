/** Fixed locale so SSR (Node) and client (browser) render the same strings. */
const LOCALE = "en-US";

export function formatNumber(value: number): string {
  return value.toLocaleString(LOCALE);
}

export function formatCurrency(value: number): string {
  return `$${formatNumber(value)}`;
}

export function formatDate(value: Date | string): string {
  return new Date(value).toLocaleDateString(LOCALE);
}
