export const WA_NUMBER = '5355054254';           // single definition (CONV-01)
export const WA_DISPLAY = '+53 5505 4254';
export function buildWaHref({ text, ref }: { text: string; ref: string }): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`${text}\n\nRef: ${ref}`)}`;
}
