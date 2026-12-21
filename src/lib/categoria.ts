// Deduce la categoría visual de una página por su URL (así no hace falta tocar los artículos).
export type CatVisual = { clase: string; icono: 'creatina' | 'proteina' | 'analisis' | 'matraz' | 'omega' | 'llama' | 'aminoacidos'; etiqueta: string };

export function categoriaDe(url: string = ''): CatVisual {
  const en = url.startsWith('/en/');
  if (url.includes('creatin')) return { clase: 'c-creatina', icono: 'creatina', etiqueta: en ? 'Creatine' : 'Creatina' };
  if (url.includes('protein') || url.includes('whey')) return { clase: 'c-proteina', icono: 'proteina', etiqueta: en ? 'Protein' : 'Proteína' };
  if (url.includes('omega')) return { clase: 'c-omega', icono: 'omega', etiqueta: 'Omega-3' };
  if (url.includes('quemagrasas') || url.includes('fat-burner')) return { clase: 'c-quemagrasas', icono: 'llama', etiqueta: en ? 'Fat burners' : 'Quemagrasas' };
  if (url.includes('bcaa') || url.includes('aminoacid') || url.includes('amino-acid')) return { clase: 'c-amino', icono: 'aminoacidos', etiqueta: en ? 'Amino acids' : 'Aminoácidos' };
  if (url.includes('analisis') || url.includes('certificado') || url.includes('analysis')) return { clase: 'c-analisis', icono: 'analisis', etiqueta: en ? 'Lab tests' : 'Análisis' };
  return { clase: 'c-creatina', icono: 'matraz', etiqueta: en ? 'Guide' : 'Guía' };
}
