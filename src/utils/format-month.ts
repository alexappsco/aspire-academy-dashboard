/** Month name in the UI language (the API `label` is always Arabic). `month` is 1-12. */
export function formatMonth(month: number, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(
    Date.UTC(2000, month - 1, 1)
  );
}
