// Base de datos de productos del comparador (España).
// Para añadir un producto: copia una entrada, rellena los datos y pon la fecha del precio.
// - formatoG: gramos de producto del envase.
// - pctActivo: % de principio activo (proteína por 100 g en whey). En creatina monohidrato comparamos por kg de producto (null).
// - Campos de calidad: true = verificado que sí, false = verificado que no, null/ausente = pendiente de revisar.
//   Lo que aún no hemos podido verificar recibe una puntuación parcial neutra (ver /metodologia/).

export type Categoria = 'creatina' | 'proteina';

export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  categoria: Categoria;
  tipo: string;
  tienda: string;
  url?: string;
  formatoG: number;
  precio: number;
  pctActivo: number | null;
  fechaPrecio: string; // AAAA-MM-DD
  fuentePrecio?: string; // URL de donde sale el precio, si no es la tienda
  nota?: string;
  // Calidad
  coa: boolean | null;          // certificado/análisis de laboratorio externo publicado (en whey: aminograma de laboratorio)
  creapure?: boolean;           // creatina: origen Creapure® (materia prima conocida)
  terceros?: string;            // certificación de terceros (Informed Sport/Choice…)
  etiquetaClara?: boolean | null; // creatina: monohidrato puro sin sabor ni mezclas; whey: origen y % por ración claros
  sinAminoAnadidos?: boolean | null; // whey
  contaminantes?: boolean | null;    // whey: análisis de metales pesados/micro publicados
  // Ficha técnica
  ingredientes?: string;             // lista de ingredientes resumida, tal como la declara la etiqueta
  edulcorantes?: string[] | null;    // [] = sin edulcorantes; null/ausente = sin verificar
  azucaresG?: number;                // azúcares por 100 g
  aditivos?: 'pocos' | 'muchos';     // emulsionantes, espesantes, colorantes…
  origenDeclarado?: boolean;         // whey: tipo de suero y origen/fabricante de la materia prima
  aminograma?: 'laboratorio' | 'declarado' | 'no'; // whey
}

const DEC_CREA = 'https://www.decathlon.es/es/salud-y-bienestar/creatina';
const DEC_CREA_MONO = 'https://www.decathlon.es/es/salud-y-bienestar/creatina-monohidrato';
const DEC_PROT = 'https://www.decathlon.es/es/salud-y-bienestar/proteinas';
const FIT = 'https://www.fitadium.com/es/516-los-mas-vendidos';
const crea = (p: Omit<Producto, 'categoria' | 'pctActivo'>): Producto => ({ categoria: 'creatina', pctActivo: null, ...p });
const whey = (p: Omit<Producto, 'categoria'>): Producto => ({ categoria: 'proteina', ...p });

export const productos: Producto[] = [
  // ── Creatina monohidrato
  crea({ id: 'hsn-creatina-200mesh-1kg', nombre: 'Creatina monohidrato en polvo 200 mesh', marca: 'HSN', tipo: 'Monohidrato 200 mesh', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/raw-series/creatina-monohidrato-en-polvo-200-mesh-1kg', formatoG: 1000, precio: 13.9, fechaPrecio: '2026-10-23', fuentePrecio: 'https://www.globerada.com/precios/hsn-creatina-monohidrato-en-polvo-1kg.html', creapure: false, coa: true, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato', nota: 'Publica análisis de metales pesados por lote (Eurofins, ISO 17025). No publica pureza por HPLC.' }),
  crea({ id: 'hsn-creatina-200mesh-500g', nombre: 'Creatina monohidrato en polvo 200 mesh', marca: 'HSN', tipo: 'Monohidrato 200 mesh', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/raw-series/creatina-monohidrato-en-polvo-200-mesh-500g', formatoG: 500, precio: 7.4, fechaPrecio: '2026-10-23', fuentePrecio: 'https://www.globerada.com/precios/hsn-creatina-monohidrato-en-polvo-1kg.html', creapure: false, coa: true, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato', nota: 'Publica análisis de metales pesados por lote (Eurofins, ISO 17025). No publica pureza por HPLC.' }),
  crea({ id: 'masmusculo-200mesh-1kg', nombre: 'Creatina Monohidrato 200 Mesh', marca: 'Masmusculo', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC_CREA, formatoG: 1000, precio: 15.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'ostrovit-1kg', nombre: 'Creatine Monohydrate', marca: 'OstroVit', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA, formatoG: 1000, precio: 22.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creatina-1kg', nombre: 'Creatine Monohydrate', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Myprotein', url: 'https://www.myprotein.es/', formatoG: 1000, precio: 26.49, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/myprotein-creatine-monohydrate.html', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creatina-500g', nombre: 'Creatine Monohydrate', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Myprotein', url: 'https://www.myprotein.es/', formatoG: 500, precio: 14.99, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/myprotein-creatine-monohydrate.html', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creatina-250g', nombre: 'Creatine Monohydrate', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Myprotein', url: 'https://www.myprotein.es/', formatoG: 250, precio: 8.99, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/myprotein-creatine-monohydrate.html', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'masmusculo-200mesh-sabores-500g', nombre: 'Creatina 200 Mesh (sabores)', marca: 'Masmusculo', tipo: 'Monohidrato 200 mesh con sabor', tienda: 'Decathlon', url: DEC_CREA, formatoG: 500, precio: 12.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes. Para creatina, lo ideal es monohidrato solo.' }),
  crea({ id: 'iron-addict-500g', nombre: '100% Creatina Mesh 200', marca: 'Iron Addict Labs', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 500, precio: 21.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'iron-addict-300g', nombre: '100% Creatina Mesh 200', marca: 'Iron Addict Labs', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 17.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'lifepro-200mesh-500g', nombre: 'Creatine Monohydrate 200 Mesh', marca: 'Life Pro', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC_CREA, formatoG: 500, precio: 19.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'masmusculo-creapure-1kg', nombre: 'Creatina Monohidrato Creapure', marca: 'Masmusculo', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 1000, precio: 51.57, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'masmusculo-creapure-500g', nombre: 'Creatina Monohidrato Creapure', marca: 'Masmusculo', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 500, precio: 27.01, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'vitobest-300g', nombre: 'Creatina monohidrato (sabores)', marca: 'Vitobest', tipo: 'Monohidrato con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 16.38, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes. Para creatina, lo ideal es monohidrato solo.' }),
  crea({ id: 'masmusculo-clonapure-300g', nombre: 'Clonapure', marca: 'Masmusculo', tipo: 'Monohidrato con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 19.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes. Para creatina, lo ideal es monohidrato solo.' }),
  crea({ id: 'myprotein-impact-250g', nombre: 'Impact Creatina', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 250, precio: 14.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creapure-1kg', nombre: 'Creapure® Creatina', marca: 'Myprotein', tipo: 'Monohidrato Creapure®', tienda: 'Myprotein', url: 'https://www.myprotein.es/', formatoG: 1000, precio: 69.99, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/myprotein-creapure-1000g.html', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creapure-500g', nombre: 'Creapure® Creatina', marca: 'Myprotein', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 500, precio: 39.9, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'weider-micronizada-300g', nombre: 'Creatina micronizada (sabor)', marca: 'Weider', tipo: 'Monohidrato micronizado con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 20.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes. Para creatina, lo ideal es monohidrato solo.' }),
  crea({ id: 'dymatize-creapure-500g', nombre: 'Creatina Monohidrato Creapure', marca: 'Dymatize', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 500, precio: 34.99, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'amix-750g', nombre: 'Creatina Monohidratada', marca: 'Amix', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA, formatoG: 750, precio: 53.9, fechaPrecio: '2026-12-21', nota: 'Formato de 500 g + 250 g gratis.', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'decathlon-creapure-300g', nombre: 'Creatina Monohidrato Creapure', marca: 'Decathlon', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 300, precio: 21.99, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'wheyland-300g', nombre: 'Creatina Mesh 200', marca: 'Wheyland', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 22.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'on-creatina-317g', nombre: 'Creatina en polvo', marca: 'Optimum Nutrition', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA, formatoG: 317, precio: 24.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: '226ers-mono-300g', nombre: 'Creatine Monohydrate', marca: '226ERS', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 27.0, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'prozis-mono-300g', nombre: 'Monohidrato de creatina', marca: 'Prozis', tipo: 'Monohidrato', tienda: 'Prozis', url: 'https://www.prozis.com/es/es/prozis/monohidrato-de-creatina-300-g', formatoG: 300, precio: 28.99, fechaPrecio: '2026-12-20', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'greenwhey-creapure-300g', nombre: 'Creatina Creapure®', marca: 'Greenwhey', tipo: 'Monohidrato Creapure®', tienda: 'Fitadium', url: FIT, formatoG: 300, precio: 29.95, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'biotech-100-300g', nombre: '100% Creatine Monohydrate', marca: 'BioTechUSA', tipo: 'Monohidrato', tienda: 'Fitadium', url: FIT, formatoG: 300, precio: 29.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'scitec-300g', nombre: 'Creatine Monohydrate', marca: 'Scitec Nutrition', tipo: 'Monohidrato', tienda: 'Fitadium', url: FIT, formatoG: 300, precio: 29.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'weider-creapure-375g', nombre: 'Creatinas Premium 100% Creapure', marca: 'Weider', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 375, precio: 34.9, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'lifepro-creapure-250g', nombre: 'Creatine Creapure micronizada', marca: 'Life Pro', tipo: 'Monohidrato Creapure® micronizada', tienda: 'Decathlon', url: DEC_CREA, formatoG: 250, precio: 26.5, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: '226ers-creapure-300g', nombre: 'Creatine Creapure', marca: '226ERS', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA, formatoG: 300, precio: 32.0, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'nutrimuscle-creapure-150g', nombre: 'Creatina Creapure®', marca: 'Nutrimuscle', tipo: 'Monohidrato Creapure®', tienda: 'Fitadium', url: FIT, formatoG: 150, precio: 16.95, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'crown-creapure-300g', nombre: 'Creatina Creapure®', marca: 'Crown Sport Nutrition', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 35.99, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),

  // ── Proteína whey
  whey({ id: 'hsn-evobasic-2kg', nombre: 'Evobasic Whey', marca: 'HSN', tipo: 'Concentrado (WPC)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evobasic-whey', formatoG: 2000, precio: 43.07, pctActivo: 71, fechaPrecio: '2026-12-20', fuentePrecio: 'https://www.globerada.com/precios/hsn-evobasic-whey-2kg-chocolate.html', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, nota: 'Publica aminograma declarado, sin certificado de laboratorio.', aminograma: 'declarado', origenDeclarado: true, edulcorantes: ['sucralosa'], azucaresG: 0.9, aditivos: 'pocos', ingredientes: 'Concentrado de suero, café, sal, aromas, colorante (caramelo amónico), sucralosa, lactasa' }),
  whey({ id: 'hsn-evowhey-2kg', nombre: 'Evowhey Protein', marca: 'HSN', tipo: 'Concentrado (WPC, nzmp™ Fonterra)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evowhey-protein-2-0', formatoG: 2000, precio: 54.99, pctActivo: 79, fechaPrecio: '2026-12-20', fuentePrecio: 'https://www.globerada.com/precios/hsn-evowhey-protein-2kg.html', coa: true, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, terceros: undefined, aminograma: 'laboratorio', origenDeclarado: true, edulcorantes: ['sucralosa'], azucaresG: 5.6, aditivos: 'pocos', ingredientes: 'Concentrado de suero nzmp™, aromas, lecitina de girasol, sal, sucralosa, carotenos, lactasa' }),
  whey({ id: 'prozis-realwhey-1kg', nombre: '100% Real Whey Protein', marca: 'Prozis', tipo: 'Concentrado (WPC)', tienda: 'Prozis', url: 'https://www.prozis.com/es/es/', formatoG: 1000, precio: 37.99, pctActivo: 71, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: false, nota: 'Sin stock al consultar. La web dice 76 % de proteína, pero su tabla da 71 %.', aminograma: 'declarado', origenDeclarado: false, edulcorantes: ['acesulfamo K', 'sucralosa'], azucaresG: 2.8, aditivos: 'pocos', ingredientes: 'Concentrado de suero (91 %), cacao, aromas, gomas guar y xantana, acesulfamo K, sucralosa, lecitinas (sabor chocolate-caramelo)' }),
  whey({ id: 'myprotein-impact-900g', nombre: 'Impact Whey Protein', marca: 'Myprotein', tipo: 'Concentrado (WPC)', tienda: 'Myprotein', url: 'https://myprotein.es/sports-nutrition/impact-whey-protein/10530943.html', formatoG: 900, precio: 39.99, pctActivo: 75, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, terceros: 'Informed Choice', aminograma: 'declarado', origenDeclarado: false, edulcorantes: ['sucralosa'], azucaresG: 5.1, aditivos: 'pocos', ingredientes: 'Concentrado de suero, lecitina de soja y girasol, sucralosa' }),
  whey({ id: 'decathlon-whey-1500g', nombre: 'Whey Proteína chocolate', marca: 'Decathlon', tipo: 'WPC + leche desnatada', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/whey-proteina-chocolate-1-5-kg/349426/g122m8828117', formatoG: 1500, precio: 64.99, pctActivo: 70, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true }),
  whey({ id: 'masmusculo-protein80-1kg', nombre: 'Whey Protein80', marca: 'Masmusculo', tipo: 'Concentrado (WPC)', tienda: 'Decathlon', url: DEC_PROT, formatoG: 1000, precio: 49.99, pctActivo: 73, fechaPrecio: '2026-12-21', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: false, nota: 'Se llama "80" pero su tabla da unos 73 g de proteína por 100 g.', azucaresG: 8 }),
  whey({ id: 'on-gsw-2270g', nombre: 'Gold Standard 100% Whey', marca: 'Optimum Nutrition', tipo: 'Mezcla aislado + concentrado', tienda: 'Amazon', url: 'https://www.amazon.es/', formatoG: 2270, precio: 114.99, pctActivo: 77, fechaPrecio: '2026-10-25', fuentePrecio: 'https://www.globerada.com/precios/optimum-nutrition-100-whey-gold-standard-2273g.html', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, nota: 'Precio de la tienda oficial de la marca en Amazon.', aminograma: 'declarado', origenDeclarado: true, edulcorantes: ['acesulfamo K'], azucaresG: 3.3, aditivos: 'pocos', ingredientes: 'Aislado y concentrado de suero, péptidos de suero, lecitina de soja, cacao, aromas, acesulfamo K' }),
  whey({ id: 'biotech-isowheyzero-2270g', nombre: 'Iso Whey Zero', marca: 'BioTechUSA', tipo: 'Aislado (WPI)', tienda: 'Miravia', url: 'https://www.miravia.es/', formatoG: 2270, precio: 103.89, pctActivo: 84, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/biotech-usa-iso-whey-zero-2270g-6239399.html', coa: null, contaminantes: null, etiquetaClara: true, aminograma: 'declarado', origenDeclarado: true, sinAminoAnadidos: false, edulcorantes: ['sucralosa'], aditivos: 'muchos', ingredientes: 'Aislado de suero (88 %), trozos de galleta con azúcar, L-glutamina, BCAA, crema vegetal, espesantes y emulsionantes (11 aditivos E), sucralosa (sabor Black Biscuit)' }),
];

/** € por kg de lo que de verdad importa: proteína real en whey, producto en creatina. */
export function eurosPorKgActivo(p: Producto): number {
  const kg = p.formatoG / 1000;
  const factor = p.pctActivo ? p.pctActivo / 100 : 1;
  return p.precio / kg / factor;
}

// Criterios de calidad de la metodología pública (/metodologia/).
// Cada criterio da [puntos obtenidos, puntos máximos, ¿dato sin verificar?].
// Lo no verificado recibe crédito parcial: ni premia ni hunde el producto.
type Criterio = [number, number, boolean];
const bool = (v: boolean | null | undefined, max: number, siNoSabemos: number): Criterio =>
  v === true ? [max, max, false] : v === false ? [0, max, false] : [siNoSabemos, max, true];

function criteriosCreatina(p: Producto): Criterio[] {
  const pura = p.etiquetaClara !== false && !p.edulcorantes?.length;
  return [
    // Composición: monohidrato como único ingrediente
    [pura ? 35 : 18, 35, false],
    // Etiqueta y dosis por toma claras
    [pura ? 15 : 10, 15, false],
    // Materia prima de origen conocido (Creapure®, fabricada en Alemania con controles propios)
    [p.creapure ? 20 : 8, 20, false],
    // Análisis de laboratorio externo por lote publicados
    bool(p.coa, 20, 6),
    // Certificación antidopaje de terceros
    [p.terceros ? 10 : 0, 10, false],
  ];
}

function criteriosWhey(p: Producto): Criterio[] {
  const pct = p.pctActivo ?? 0;
  const ed = p.edulcorantes;
  const azucar = (p.azucaresG ?? 0) > 10;
  const limpieza: Criterio =
    ed == null ? [8, 15, true]
    : ed.length === 0 && !azucar && p.aditivos !== 'muchos' ? [15, 15, false]
    : p.aditivos === 'muchos' || azucar ? [3, 15, false]
    : ed.length > 1 ? [7, 15, false]
    : [10, 15, false];
  return [
    // Proteína real por 100 g
    [pct >= 80 ? 30 : pct >= 75 ? 24 : pct >= 70 ? 18 : 10, 30, false],
    // Edulcorantes, azúcares y aditivos
    limpieza,
    // Tipo de suero y origen de la materia prima declarados
    bool(p.origenDeclarado, 10, 5),
    // Aminograma (de laboratorio externo vale más que solo declarado)
    p.aminograma === 'laboratorio' ? [15, 15, false] : p.aminograma === 'declarado' ? [8, 15, false] : p.aminograma === 'no' ? [0, 15, false] : [5, 15, true],
    // Análisis de contaminantes (metales pesados, microbiología) publicados
    bool(p.contaminantes, 15, 4),
    // Sin aminoácidos libres añadidos (evita inflar la proteína de la etiqueta)
    bool(p.sinAminoAnadidos, 10, 5),
    // Certificación de terceros (Informed Choice/Sport…)
    [p.terceros ? 5 : 0, 5, false],
  ];
}

/** Peso del precio en la nota total; el resto (75 %) es calidad. */
const PESO_PRECIO = 0.25;

export interface Puntuacion { calidad: number; ptsPrecio: number; total: number; pendientes: number }

/** Calidad (0-100, sin precio), puntos de precio (0-100) y nota total (0-100: 75 % calidad + 25 % precio). */
export function puntuar(p: Producto, todos: Producto[] = productos): Puntuacion {
  const crit = p.categoria === 'creatina' ? criteriosCreatina(p) : criteriosWhey(p);
  const max = crit.reduce((s, [, m]) => s + m, 0);
  const calidad = (crit.reduce((s, [pts]) => s + pts, 0) / max) * 100;
  const pendientes = crit.filter(([, , pend]) => pend).length;
  const min = Math.min(...todos.filter((x) => x.categoria === p.categoria).map(eurosPorKgActivo));
  const precio = min / eurosPorKgActivo(p); // 1 = el más barato
  return {
    calidad: Math.round(calidad),
    ptsPrecio: Math.round(precio * 100),
    total: Math.round(calidad * (1 - PESO_PRECIO) + precio * 100 * PESO_PRECIO),
    pendientes,
  };
}

export const categorias: Record<Categoria, { nombre: string; unidad: string; guia: string }> = {
  creatina: { nombre: 'Creatina', unidad: '€/kg de creatina', guia: '/guias/mejor-creatina-monohidrato/' },
  proteina: { nombre: 'Proteína whey', unidad: '€/kg de proteína real', guia: '/guias/mejor-proteina-whey-calidad-precio/' },
};
