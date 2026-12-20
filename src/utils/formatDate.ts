// Show the date as is, because converting it to local time could show it wrong. F.e. previous day.
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

export function formatDate(date: string): string {
  return dateFormat.format(new Date(date));
}
