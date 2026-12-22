// Páginas equivalentes en cada idioma, para el hreflang y el selector de idioma.
// Las páginas que solo existen en español e inglés pueden seguir usando `alt` en su frontmatter.
import type { Lang } from '../i18n';

// Idiomas todavía en borrador (noindex): no se enlazan ni se declaran en hreflang desde los demás idiomas.
export const idiomasBorrador: Lang[] = ['fr'];

export const equivalentes: Partial<Record<Lang, string>>[] = [
  { es: '/', en: '/en/', fr: '/fr/' },
  { es: '/comparador/', en: '/en/compare/', fr: '/fr/comparateur/' },
  { es: '/calculadoras/', en: '/en/calculators/', fr: '/fr/calculateurs/' },
  { es: '/metodologia/', en: '/en/methodology/', fr: '/fr/methodologie/' },
  { es: '/guias/', en: '/en/guides/', fr: '/fr/guides/' },
  { es: '/suplementos/', en: '/en/supplements/', fr: '/fr/complements/' },
];
