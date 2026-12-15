// Single WhatsApp source (D-12): the only file under src/ that holds the number and the wa.me host.
export const WA_NUMBER = '5355054254';
export const WA_DISPLAY = '+53 5505 4254';

// Prefilled message bodies keyed by Ref (D-08/D-09). buildWaHref appends the Ref line.
export const WA_MESSAGES: Record<'web-portada' | 'web-fijo' | 'web-contacto', string> = {
  'web-portada': 'Hola, vi la página y quiero información sobre un equipo de respaldo para los apagones.',
  'web-fijo': 'Hola, estuve viendo la página y quiero información sobre el respaldo para los apagones.',
  'web-contacto': 'Hola, vi la página y quiero que me orienten sobre un equipo de respaldo para los apagones.',
};

export function buildWaHref({ text, ref }: { text: string; ref: string }): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`${text}\n\nRef: ${ref}`)}`;
}
