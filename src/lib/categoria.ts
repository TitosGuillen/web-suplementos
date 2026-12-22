// Deduce la categoría visual de una página por su URL (así no hace falta tocar los artículos).
export type CatVisual = { clase: string; icono: 'creatina' | 'proteina' | 'analisis' | 'matraz' | 'omega' | 'llama' | 'aminoacidos'; etiqueta: string };

export function categoriaDe(url: string = ''): CatVisual {
  const i = url.startsWith('/en/') ? 1 : url.startsWith('/fr/') ? 2 : 0;
  const L = (es: string, en: string, fr: string) => [es, en, fr][i];
  const has = (...k: string[]) => k.some((x) => url.includes(x));
  if (has('creatin')) return { clase: 'c-creatina', icono: 'creatina', etiqueta: L('Creatina', 'Creatine', 'Créatine') };
  if (has('protein', 'whey')) return { clase: 'c-proteina', icono: 'proteina', etiqueta: L('Proteína', 'Protein', 'Protéines') };
  if (has('omega')) return { clase: 'c-omega', icono: 'omega', etiqueta: 'Omega-3' };
  if (has('quemagrasas', 'fat-burner', 'bruleur')) return { clase: 'c-quemagrasas', icono: 'llama', etiqueta: L('Quemagrasas', 'Fat burners', 'Brûleurs de graisse') };
  if (has('pre-entreno', 'pre-workout', 'pre-workout', 'booster')) return { clase: 'c-quemagrasas', icono: 'matraz', etiqueta: L('Pre-entreno', 'Pre-workout', 'Pré-workout') };
  if (has('colageno', 'vitamina', 'magnesio', 'collagen', 'vitamin', 'magnesium', 'collagene')) return { clase: 'c-omega', icono: 'matraz', etiqueta: L('Salud', 'Health', 'Santé') };
  if (has('beta-alanin', 'bcaa', 'aminoacid', 'amino-acid', 'acides-amines')) return { clase: 'c-amino', icono: 'aminoacidos', etiqueta: L('Aminoácidos', 'Amino acids', 'Acides aminés') };
  if (has('analisis', 'certificado', 'analysis', 'analyse', 'certificat')) return { clase: 'c-analisis', icono: 'analisis', etiqueta: L('Análisis', 'Lab tests', 'Analyses') };
  return { clase: 'c-creatina', icono: 'matraz', etiqueta: L('Guía', 'Guide', 'Guide') };
}
