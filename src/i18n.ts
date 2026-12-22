// Textos de la interfaz por idioma. El contenido largo (guías) va en sus propias páginas.
export type Lang = 'es' | 'en' | 'fr';
export const langs: Lang[] = ['es', 'en', 'fr'];

export const ui = {
  es: {
    locale: 'es-ES',
    home: '/',
    nav: { guias: ['/guias/', 'Guías'], calc: ['/calculadoras/', 'Calculadoras'], metodo: ['/metodologia/', 'Metodología'], comp: ['/comparador/', 'Comparador de precios'] },
    footerAbout: 'Analizamos suplementos con datos que cualquiera puede comprobar: precio por gramo real, certificados de análisis y método publicado. La puntuación nunca depende de comisiones.',
    footerTools: 'Herramientas', footerTransp: 'Transparencia',
    footerLinks: [['/metodologia/', 'Metodología'], ['/afiliados/', 'Afiliados'], ['/sobre/', 'Quiénes somos'], ['/aviso-legal/', 'Aviso legal']],
    legal: 'Contenido informativo. No sustituye el consejo de un profesional sanitario. Algunos enlaces pueden ser de afiliado y no cambian la puntuación.',
    defaultDesc: 'Comparativas de suplementos con datos comprobables: precio por gramo real, certificados de análisis y método publicado.',
    otherLang: ['/en/', 'English'],
  },
  en: {
    locale: 'en-GB',
    home: '/en/',
    nav: { guias: ['/en/guides/', 'Guides'], calc: ['/en/calculators/', 'Calculators'], metodo: ['/en/methodology/', 'Methodology'], comp: ['/en/compare/', 'Price comparison'] },
    footerAbout: 'We review supplements with data anyone can check: real price per gram of active ingredient, certificates of analysis and a published method. Scores never depend on commissions.',
    footerTools: 'Tools', footerTransp: 'Transparency',
    footerLinks: [['/en/methodology/', 'Methodology']],
    legal: 'For information only. Not a substitute for advice from a health professional. Some links may be affiliate links; they never change the scores.',
    defaultDesc: 'Supplement comparisons with checkable data: real price per gram, certificates of analysis and a published method.',
    otherLang: ['/', 'Español'],
  },
  fr: {
    locale: 'fr-FR',
    home: '/fr/',
    nav: { guias: ['/fr/guides/', 'Guides'], calc: ['/fr/calculateurs/', 'Calculateurs'], metodo: ['/fr/methodologie/', 'Méthodologie'], comp: ['/fr/comparateur/', 'Comparateur de prix'] },
    footerAbout: 'Nous analysons les compléments avec des données que chacun peut vérifier : prix au gramme réel, certificats d’analyse et méthode publiée. La note ne dépend jamais des commissions.',
    footerTools: 'Outils', footerTransp: 'Transparence',
    footerLinks: [['/fr/methodologie/', 'Méthodologie']],
    legal: 'Contenu informatif. Ne remplace pas l’avis d’un professionnel de santé. Certains liens peuvent être affiliés ; ils ne changent jamais la note.',
    defaultDesc: 'Comparatifs de compléments avec des données vérifiables : prix au gramme réel, certificats d’analyse et méthode publiée.',
    otherLang: ['/', 'Español'],
  },
} as const;

/** Textos del comparador (también se pasan al script del navegador). */
export const tComp = {
  es: {
    title: 'Comparador de precios', lead: 'Ordenamos cada producto por <strong>precio por kg de principio activo</strong> y por <strong>calidad</strong>: ficha técnica (pureza, edulcorantes, azúcares y aditivos), análisis publicados, origen de la materia prima y certificaciones.',
    productos: 'productos', revision: 'Última revisión de precios', buscar: 'Buscar marca o producto…',
    orden: { total: 'Mejor calidad/precio', calidad: 'Mejor calidad', eurKg: 'Más barato por kg real', precio: 'Envase más barato', formato: 'Envase más grande' },
    todas: 'Todas las tiendas', soloCreapure: 'Solo Creapure®', soloCoa: 'Solo con análisis publicados',
    ordenados: 'ordenados por', leerGuia: 'Leer la guía de', ninguno: 'Ningún producto cumple esos filtros todavía.',
    nota: 'nota', calidad: 'Calidad', porVerificar: 'por verificar', dato: 'dato', datos: 'datos', precioRel: 'Precio relativo (más corta = más barato)',
    en: 'en', precioDel: 'precio del', ver: 'Ver en', alMes: 'al mes (5 g/día)', porBatido: 'por 25 g de proteína', capsula: 'cápsula', capsulas: 'cápsulas', colageno: 'colágeno', enAceite: 'en aceite', antes: 'antes', minimo: 'Precio más bajo registrado',
    analisisOk: 'Análisis publicados', analisisNo: 'Sin análisis externo', analisisPend: 'Análisis: sin publicar', proteina: 'proteína', sinEdulc: 'Sin edulcorantes', tipoProt: 'Todos los tipos de proteína', fuentes: { concentrado: 'Concentrado de suero', aislado: 'Aislado de suero', hidrolizado: 'Hidrolizado / clear', caseina: 'Caseína', mezcla: 'Mezcla', vegetal: 'Vegetal', huevo: 'Huevo' }, soloMono: 'Solo monohidrato', azucares: 'g azúcares/100 g', muchosAditivos: 'Muchos aditivos', aminoAnadidos: 'Aminoácidos añadidos', ingredientes: 'Ingredientes',
    best: { total: 'Mejor calidad/precio', calidad: 'Mejor calidad', eurKg: 'El más barato' },
  },
  en: {
    title: 'Supplement price comparison', lead: 'We rank every product by <strong>price per kg of active ingredient</strong> and by <strong>quality</strong>: label facts (purity, sweeteners, sugars and additives), published lab tests, raw-material origin and certifications.',
    productos: 'products', revision: 'Prices last checked', buscar: 'Search brand or product…',
    orden: { total: 'Best value (quality/price)', calidad: 'Best quality', eurKg: 'Cheapest per real kg', precio: 'Cheapest pack', formato: 'Largest pack' },
    todas: 'All shops', soloCreapure: 'Creapure® only', soloCoa: 'Published lab tests only',
    ordenados: 'sorted by', leerGuia: 'Read the guide to', ninguno: 'No product matches these filters yet.',
    nota: 'score', calidad: 'Quality', porVerificar: 'to verify', dato: 'item', datos: 'items', precioRel: 'Relative price (shorter = cheaper)',
    en: 'at', precioDel: 'price on', ver: 'View at', alMes: 'per month (5 g/day)', porBatido: 'per 25 g of protein', capsula: 'capsule', capsulas: 'capsules', colageno: 'collagen', enAceite: 'in oil', antes: 'was', minimo: 'Lowest price recorded',
    analisisOk: 'Lab tests published', analisisNo: 'No external lab test', analisisPend: 'Lab tests: not published', proteina: 'protein', sinEdulc: 'No sweeteners', tipoProt: 'All protein types', fuentes: { concentrado: 'Whey concentrate', aislado: 'Whey isolate', hidrolizado: 'Hydrolysed / clear', caseina: 'Casein', mezcla: 'Blend', vegetal: 'Plant-based', huevo: 'Egg' }, soloMono: 'Monohydrate only', azucares: 'g sugar/100 g', muchosAditivos: 'Many additives', aminoAnadidos: 'Added amino acids', ingredientes: 'Ingredients',
    best: { total: 'Best value', calidad: 'Best quality', eurKg: 'Cheapest' },
  },
  fr: {
    title: 'Comparateur de prix', lead: 'Nous classons chaque produit par <strong>prix au kg de principe actif</strong> et par <strong>qualité</strong> : fiche technique (pureté, édulcorants, sucres et additifs), analyses publiées, origine de la matière première et certifications.',
    productos: 'produits', revision: 'Dernière vérification des prix', buscar: 'Chercher une marque ou un produit…',
    orden: { total: 'Meilleur rapport qualité/prix', calidad: 'Meilleure qualité', eurKg: 'Le moins cher au kg réel', precio: 'Pot le moins cher', formato: 'Plus grand format' },
    todas: 'Toutes les boutiques', soloCreapure: 'Creapure® uniquement', soloCoa: 'Avec analyses publiées',
    ordenados: 'triés par', leerGuia: 'Lire le guide :', ninguno: 'Aucun produit ne correspond encore à ces filtres.',
    nota: 'note', calidad: 'Qualité', porVerificar: 'à vérifier', dato: 'donnée', datos: 'données', precioRel: 'Prix relatif (plus court = moins cher)',
    en: 'chez', precioDel: 'prix du', ver: 'Voir chez', alMes: 'par mois (5 g/jour)', porBatido: 'pour 25 g de protéines', capsula: 'gélule', capsulas: 'gélules', colageno: 'collagène', enAceite: 'dans l’huile', antes: 'avant', minimo: 'Prix le plus bas relevé',
    analisisOk: 'Analyses publiées', analisisNo: 'Pas d’analyse externe', analisisPend: 'Analyses : non publiées', proteina: 'protéines', sinEdulc: 'Sans édulcorant', tipoProt: 'Tous les types de protéines', fuentes: { concentrado: 'Whey concentrée', aislado: 'Whey isolat', hidrolizado: 'Hydrolysée / clear', caseina: 'Caséine', mezcla: 'Mélange', vegetal: 'Végétale', huevo: 'Œuf' }, soloMono: 'Monohydrate uniquement', azucares: 'g de sucres/100 g', muchosAditivos: 'Beaucoup d’additifs', aminoAnadidos: 'Acides aminés ajoutés', ingredientes: 'Ingrédients',
    best: { total: 'Meilleur rapport qualité/prix', calidad: 'Meilleure qualité', eurKg: 'Le moins cher' },
  },
};
