export function htmlToText(html: string): string {
  const withLineBreaks = html.replaceAll('</p>', '</p>\n');
  const { body } = new DOMParser().parseFromString(withLineBreaks, 'text/html');

  return body.textContent.trim();
}
