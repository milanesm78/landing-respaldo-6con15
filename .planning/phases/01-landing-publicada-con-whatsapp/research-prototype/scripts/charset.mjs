// Single source of truth for the WOFF2 subsets: used by subset-fonts.mjs (authoring) and check-dist.mjs (gate).
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(0x20 + i)).join('');
export const CHARSET = ascii + 'áéíóúüñÁÉÍÓÚÜÑ¿¡·–—’‘“”«»…°€ ';
