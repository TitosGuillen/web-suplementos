// Deduce la categoría visual de una página por su URL (así no hace falta tocar los artículos).
export type CatVisual = { clase: string; icono: 'creatina' | 'proteina' | 'analisis' | 'matraz'; etiqueta: string };

export function categoriaDe(url: string = ''): CatVisual {
  if (url.includes('creatina')) return { clase: 'c-creatina', icono: 'creatina', etiqueta: 'Creatina' };
  if (url.includes('proteina') || url.includes('whey')) return { clase: 'c-proteina', icono: 'proteina', etiqueta: 'Proteína' };
  if (url.includes('analisis') || url.includes('certificado')) return { clase: 'c-analisis', icono: 'analisis', etiqueta: 'Análisis' };
  return { clase: 'c-creatina', icono: 'matraz', etiqueta: 'Guía' };
}
