// Base de datos de productos del comparador (España).
// Para añadir un producto: copia una entrada, rellena los datos y pon la fecha del precio.
// - formatoG: gramos de producto del envase.
// - pctActivo: % de principio activo (proteína por 100 g en whey). En creatina monohidrato comparamos por kg de producto (null).
// - Omega-3: se rellenan capsulas, epaMg y dhaMg (por cápsula) y formatoG se calcula solo = gramos de EPA+DHA del bote.
// - Campos de calidad: true = verificado que sí, false = verificado que no, null/ausente = pendiente de revisar.
//   Lo que aún no hemos podido verificar recibe una puntuación parcial neutra (ver /metodologia/).

export type Categoria = 'creatina' | 'proteina' | 'omega3';
/** Tipo de proteína: concentrado de suero, aislado, hidrolizado (incl. "clear"), caseína, mezcla de suero/leche o vegetal. */
export type Fuente = 'concentrado' | 'aislado' | 'hidrolizado' | 'caseina' | 'mezcla' | 'vegetal' | 'huevo';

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
  fuente?: Fuente;                   // proteína: concentrado, aislado, caseína, vegetal…
  // Ficha técnica
  ingredientes?: string;             // lista de ingredientes resumida, tal como la declara la etiqueta
  edulcorantes?: string[] | null;    // [] = sin edulcorantes; null/ausente = sin verificar
  azucaresG?: number;                // azúcares por 100 g
  aditivos?: 'pocos' | 'muchos';     // emulsionantes, espesantes, colorantes…
  origenDeclarado?: boolean;         // whey: tipo de suero y origen/fabricante de la materia prima
  aminograma?: 'laboratorio' | 'declarado' | 'no'; // whey
  // Omega-3 (en omega-3, coa = oxidación publicada por lote; contaminantes = metales, dioxinas y PCB publicados;
  // origenDeclarado = especie o proveedor del aceite declarados, p. ej. Epax®)
  capsulas?: number;
  epaMg?: number;                    // mg de EPA por cápsula
  dhaMg?: number;                    // mg de DHA por cápsula
  forma?: 'TG' | 'rTG' | 'EE';       // triglicérido, triglicérido reesterificado o éster etílico
}

const DEC_CREA = 'https://www.decathlon.es/es/salud-y-bienestar/creatina';
const DEC_CREA_MONO = 'https://www.decathlon.es/es/salud-y-bienestar/creatina-monohidrato';
const DEC_PROT = 'https://www.decathlon.es/es/salud-y-bienestar/proteinas';
const FIT = 'https://www.fitadium.com/es/516-los-mas-vendidos';
// En creatina, pctActivo solo se rellena si el producto lleva otros ingredientes (sabores): % de creatina por toma.
const crea = (p: Omit<Producto, 'categoria' | 'pctActivo'> & { pctActivo?: number | null }): Producto => ({ categoria: 'creatina', ...p, pctActivo: p.pctActivo ?? null });
const whey = (p: Omit<Producto, 'categoria'>): Producto => ({ categoria: 'proteina', ...p });
const omega = (p: Omit<Producto, 'categoria' | 'pctActivo' | 'formatoG'> & { capsulas: number; epaMg: number; dhaMg: number }): Producto =>
  ({ categoria: 'omega3', pctActivo: null, formatoG: (p.capsulas * (p.epaMg + p.dhaMg)) / 1000, ...p });
const DEC_OMEGA = 'https://www.decathlon.es/es/salud-y-bienestar/suplemento-omega-3-y-acidos-grasos';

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
  crea({ id: 'vitobest-300g', nombre: 'Creatina monohidrato (sabores)', marca: 'Vitobest', tipo: 'Monohidrato con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 16.38, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, pctActivo: 71, edulcorantes: ['eritritol', 'sucralosa', 'acesulfamo K'], aditivos: 'pocos', ingredientes: 'Creatina monohidrato micronizada, ácido cítrico, aromas, edulcorantes (E-968, E-955, E-950), fibra de cítricos, colorante E-124 (cereza)', nota: 'Cada toma de 4,25 g lleva 3 g de creatina (71 %): el precio por kg de creatina ya lo tiene en cuenta.' }),
  crea({ id: 'masmusculo-clonapure-300g', nombre: 'Clonapure', marca: 'Masmusculo', tipo: 'Monohidrato con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 19.9, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, pctActivo: 81, edulcorantes: ['acesulfamo K'], aditivos: 'pocos', ingredientes: 'Creatina monohidrato, fosfocreatina, enzimas digestivas DigeZyme®, acesulfamo K, antiapelmazante', nota: 'Cada toma de 3 g lleva 2,43 g de creatina (81 %). La versión neutra no lleva edulcorante.' }),
  crea({ id: 'myprotein-impact-250g', nombre: 'Impact Creatina', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 250, precio: 14.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creapure-1kg', nombre: 'Creapure® Creatina', marca: 'Myprotein', tipo: 'Monohidrato Creapure®', tienda: 'Myprotein', url: 'https://www.myprotein.es/', formatoG: 1000, precio: 69.99, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/myprotein-creapure-1000g.html', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creapure-500g', nombre: 'Creapure® Creatina', marca: 'Myprotein', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 500, precio: 39.9, fechaPrecio: '2026-12-21', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'weider-micronizada-300g', nombre: 'Creatina micronizada (sabor)', marca: 'Weider', tipo: 'Monohidrato micronizado con sabor', tienda: 'Decathlon', url: DEC_CREA_MONO, formatoG: 300, precio: 20.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: false, edulcorantes: ['sucralosa', 'glucósidos de esteviol'], aditivos: 'pocos', ingredientes: 'Creatina monohidrato, maltodextrina, aromas, ácido cítrico, espirulina, dióxido de silicio, AstraGin®, sucralosa, estevia (blue raspberry)', nota: 'Lleva maltodextrina y extractos vegetales además de la creatina; la marca no indica el % de creatina por toma.' }),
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

  // ── Ampliación 22/12/2026: más creatinas (precios de listados de Decathlon, con su fecha)
  crea({ id: 'amix-creapure-300g', nombre: 'Creatina Monohidrato Creapure® (neutra)', marca: 'Amix', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/creatina-monohidrato-creapure-300g-neutro-amix-nutrition/e0e344de-81a9-4661-ba06-9ed58f510111/g78', formatoG: 300, precio: 36.9, fechaPrecio: '2026-10-16', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'amix-micronizada-300g', nombre: 'Creatina Monohidrato 100% Micronizada', marca: 'Amix', tipo: 'Monohidrato micronizado', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/amix-creatina-monohidrato-300-gr-100percent-micronizada-mejora-potencia-muscular/c236ccce-27b2-4ecc-89a3-391cf2fd5696/g410', formatoG: 300, precio: 32.2, fechaPrecio: '2026-10-21', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato micronizada (100 %)' }),
  crea({ id: 'ostrovit-300g', nombre: 'Creatine Monohydrate (sin sabor)', marca: 'OstroVit', tipo: 'Monohidrato', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/ostrovit-creatine-monohydrate-300g-unflavoured-creatina/7213d319-3d3d-4622-bac9-2a83a3f4d98b/g78', formatoG: 300, precio: 10.9, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'ostrovit-500g', nombre: 'Creatine Monohydrate (sin sabor)', marca: 'OstroVit', tipo: 'Monohidrato', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/ostrovit-creatine-monohydrate-500g-unflavoured-creatina/56085ae9-832e-4b8b-8414-fb1dc648a966/g78', formatoG: 500, precio: 17.9, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'myprotein-creatina-500g-decathlon', nombre: 'Monohidrato de Creatina (neutro)', marca: 'Myprotein', tipo: 'Monohidrato', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/myprotein-monohidrato-de-creatina-500-gr-sabor-neutro/af938881-0d12-4a9a-9529-6cf5ac2e1251/g410', formatoG: 500, precio: 19.9, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'bulk-creatina-1kg', nombre: 'Creatine Monohydrate Powder', marca: 'Bulk', tipo: 'Monohidrato', tienda: 'Amazon', url: 'https://www.bulk.com/es/creatine-monohydrate.html', formatoG: 1000, precio: 29.99, fechaPrecio: '2026-04-21', fuentePrecio: 'https://www.globerada.com/precios/bulk-creatine-monohydrate-powder-1kg.html', creapure: false, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato' }),
  crea({ id: 'nutrisport-creapure-400g', nombre: 'Creatina Monohidrato Creapure®', marca: 'Nutrisport', tipo: 'Monohidrato Creapure®', tienda: 'Farma2go', url: 'https://farma2go.com/products/creatina-monohidrato-creapure-nutrisport-400g-polvo', formatoG: 400, precio: 28.21, fechaPrecio: '2026-12-22', creapure: true, coa: null, etiquetaClara: true, edulcorantes: [], ingredientes: 'Creatina monohidrato Creapure®', nota: 'Sin stock al consultar.' }),
  crea({ id: 'masmusculo-creapure-sabor-300g', nombre: 'Creatina Creapure® (Sweet Candy)', marca: 'Masmusculo', tipo: 'Monohidrato Creapure® con sabor', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/creatina-monohidrato-creapure-300g-sweet-candy-masmusculo/6a785444-1d79-4c29-81d6-2a56389b4172/g141', formatoG: 300, precio: 29.99, fechaPrecio: '2026-10-09', creapure: true, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes.' }),
  crea({ id: 'iogenix-200mesh-650g', nombre: 'Creatina Micronizada 200 Mesh (sandía)', marca: 'IO.GENIX', tipo: 'Monohidrato 200 mesh con sabor', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/creatina-micronizada-200-mesh-edicion-limitada-650g-sandia-io-genix/e182433b-89bd-4301-b6b0-c2a3ff729517/g201', formatoG: 650, precio: 24.95, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes.' }),
  crea({ id: 'justloading-creapure-limon-200g', nombre: 'Creatina Creapure® (limón)', marca: 'JustLoading', tipo: 'Monohidrato Creapure® con sabor', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/justloading-creatina-creapure-200-g-sabor-limon/00ec5fb5-98ff-48ce-99de-28b442e717f3/g29', formatoG: 200, precio: 16.7, fechaPrecio: '2026-10-09', creapure: true, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes.' }),
  crea({ id: 'on-micronised-sabor-360g', nombre: 'Micronised Creatine Powder (blue raspberry)', marca: 'Optimum Nutrition', tipo: 'Monohidrato micronizado con sabor', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/optimum-nutrition-micronised-creatine-powder-flavoured-360g-blue-raspberry/85ba601a-9995-402a-b574-c353d99bf3dd/g289', formatoG: 360, precio: 28.99, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes.' }),
  crea({ id: 'biotech-100-sabor-300g', nombre: '100% Creatine Monohydrate (piña-mango)', marca: 'BioTechUSA', tipo: 'Monohidrato con sabor', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/100percent-creatina-monohidrato-300g-pina-mango-biotech-usa/c6bdc9fe-6f2c-421b-9afc-d295205232e3/g487', formatoG: 300, precio: 26.9, fechaPrecio: '2026-10-09', creapure: false, coa: null, etiquetaClara: false, nota: 'Versión con sabor: lleva aromas y normalmente edulcorantes.' }),
  crea({ id: 'nutrisport-celular-500g', nombre: 'Creatina Celular Creapure® (cítricos)', marca: 'Nutrisport', tipo: 'Mezcla con Creapure® (20 % creatina)', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/creatina-celular-creapure-500g-citricos-nutrisport/f1887abb-73d3-45b8-9458-c116912722c8/g4', formatoG: 500, precio: 21.76, pctActivo: 20, fechaPrecio: '2026-10-15', creapure: true, coa: null, etiquetaClara: false, ingredientes: 'Por 100 g: 20 g de creatina Creapure®, 10 g de L-glutamina, 5 g de taurina, hidratos y aromas', nota: 'Solo un 20 % es creatina: la toma de 20 g da 4 g. Por kg de creatina es de las más caras.' }),
  crea({ id: 'keepgoing-cellular-800g', nombre: 'Creatine Cellular Creapure® (mandarina)', marca: 'KeepGoing', tipo: 'Mezcla con Creapure® (38 % creatina)', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/creatina-creapure-creatine-cellular-800g/be2b8e59-e3f7-4788-a275-0a29dfb34133/novar', formatoG: 800, precio: 26.96, pctActivo: 37.5, fechaPrecio: '2026-10-08', creapure: true, coa: null, etiquetaClara: false, ingredientes: 'Creatina Creapure®, hidratos de carbono, BCAA, L-glutamina, arginina, taurina, aroma', nota: 'El bote de 800 g contiene 300 g de creatina (37,5 %).' }),
  // ── Proteína whey
  whey({ id: 'hsn-evobasic-2kg', fuente: 'concentrado', nombre: 'Evobasic Whey', marca: 'HSN', tipo: 'Concentrado (WPC)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evobasic-whey', formatoG: 2000, precio: 43.07, pctActivo: 71, fechaPrecio: '2026-12-20', fuentePrecio: 'https://www.globerada.com/precios/hsn-evobasic-whey-2kg-chocolate.html', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, nota: 'Publica aminograma declarado, sin certificado de laboratorio.', aminograma: 'declarado', origenDeclarado: true, edulcorantes: ['sucralosa'], azucaresG: 0.9, aditivos: 'pocos', ingredientes: 'Concentrado de suero, café, sal, aromas, colorante (caramelo amónico), sucralosa, lactasa' }),
  whey({ id: 'hsn-evowhey-2kg', fuente: 'concentrado', nombre: 'Evowhey Protein', marca: 'HSN', tipo: 'Concentrado (WPC, nzmp™ Fonterra)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evowhey-protein-2-0', formatoG: 2000, precio: 54.99, pctActivo: 79, fechaPrecio: '2026-12-20', fuentePrecio: 'https://www.globerada.com/precios/hsn-evowhey-protein-2kg.html', coa: true, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, terceros: undefined, aminograma: 'laboratorio', origenDeclarado: true, edulcorantes: ['sucralosa'], azucaresG: 5.6, aditivos: 'pocos', ingredientes: 'Concentrado de suero nzmp™, aromas, lecitina de girasol, sal, sucralosa, carotenos, lactasa' }),
  whey({ id: 'prozis-realwhey-1kg', fuente: 'concentrado', nombre: '100% Real Whey Protein', marca: 'Prozis', tipo: 'Concentrado (WPC)', tienda: 'Prozis', url: 'https://www.prozis.com/es/es/', formatoG: 1000, precio: 37.99, pctActivo: 71, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: false, nota: 'Sin stock al consultar. La web dice 76 % de proteína, pero su tabla da 71 %.', aminograma: 'declarado', origenDeclarado: false, edulcorantes: ['acesulfamo K', 'sucralosa'], azucaresG: 2.8, aditivos: 'pocos', ingredientes: 'Concentrado de suero (91 %), cacao, aromas, gomas guar y xantana, acesulfamo K, sucralosa, lecitinas (sabor chocolate-caramelo)' }),
  whey({ id: 'myprotein-impact-900g', fuente: 'concentrado', nombre: 'Impact Whey Protein', marca: 'Myprotein', tipo: 'Concentrado (WPC)', tienda: 'Myprotein', url: 'https://myprotein.es/sports-nutrition/impact-whey-protein/10530943.html', formatoG: 900, precio: 39.99, pctActivo: 75, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, terceros: 'Informed Choice', aminograma: 'declarado', origenDeclarado: false, edulcorantes: ['sucralosa'], azucaresG: 5.1, aditivos: 'pocos', ingredientes: 'Concentrado de suero, lecitina de soja y girasol, sucralosa' }),
  whey({ id: 'decathlon-whey-1500g', fuente: 'mezcla', nombre: 'Whey Proteína chocolate', marca: 'Decathlon', tipo: 'WPC + leche desnatada', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/whey-proteina-chocolate-1-5-kg/349426/g122m8828117', formatoG: 1500, precio: 64.99, pctActivo: 70, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true }),
  whey({ id: 'masmusculo-protein80-1kg', fuente: 'concentrado', nombre: 'Whey Protein80', marca: 'Masmusculo', tipo: 'Concentrado (WPC)', tienda: 'Decathlon', url: DEC_PROT, formatoG: 1000, precio: 49.99, pctActivo: 73, fechaPrecio: '2026-12-21', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: false, nota: 'Se llama "80" pero su tabla da unos 73 g de proteína por 100 g.', azucaresG: 8 }),
  whey({ id: 'on-gsw-2270g', fuente: 'mezcla', nombre: 'Gold Standard 100% Whey', marca: 'Optimum Nutrition', tipo: 'Mezcla aislado + concentrado', tienda: 'Amazon', url: 'https://www.amazon.es/', formatoG: 2270, precio: 114.99, pctActivo: 77, fechaPrecio: '2026-10-25', fuentePrecio: 'https://www.globerada.com/precios/optimum-nutrition-100-whey-gold-standard-2273g.html', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, nota: 'Precio de la tienda oficial de la marca en Amazon.', aminograma: 'declarado', origenDeclarado: true, edulcorantes: ['acesulfamo K'], azucaresG: 3.3, aditivos: 'pocos', ingredientes: 'Aislado y concentrado de suero, péptidos de suero, lecitina de soja, cacao, aromas, acesulfamo K' }),
  whey({ id: 'biotech-isowheyzero-2270g', fuente: 'aislado', nombre: 'Iso Whey Zero', marca: 'BioTechUSA', tipo: 'Aislado (WPI)', tienda: 'Miravia', url: 'https://www.miravia.es/', formatoG: 2270, precio: 103.89, pctActivo: 84, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.globerada.com/precios/biotech-usa-iso-whey-zero-2270g-6239399.html', coa: null, contaminantes: null, etiquetaClara: true, aminograma: 'declarado', origenDeclarado: true, sinAminoAnadidos: false, edulcorantes: ['sucralosa'], aditivos: 'muchos', ingredientes: 'Aislado de suero (88 %), trozos de galleta con azúcar, L-glutamina, BCAA, crema vegetal, espesantes y emulsionantes (11 aditivos E), sucralosa (sabor Black Biscuit)' }),

  // ── Más proteínas (ampliación 21/12/2026): aislados, hidrolizados, caseína y vegetales
  whey({ id: 'hsn-wpc80-raw-500g', fuente: 'concentrado', nombre: 'Whey Protein Concentrate 80 2.0 (sin sabor)', marca: 'HSN', tipo: 'Concentrado (WPC, nzmp™) sin sabor', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/raw-series/whey-protein-concentrate-80-2-0', formatoG: 500, precio: 17.49, pctActivo: 82, fechaPrecio: '2026-12-21', coa: true, aminograma: 'laboratorio', origenDeclarado: true, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: [], azucaresG: 5.8, aditivos: 'pocos', ingredientes: 'Concentrado de suero, lecitina de girasol', nota: 'Precio de oferta del formato de 500 g en HSN. Sin sabor: ni aromas ni edulcorantes.' }),
  whey({ id: 'hsn-isolate-raw-500g', fuente: 'aislado', nombre: '100% Whey Protein Isolate (sin sabor)', marca: 'HSN', tipo: 'Aislado (WPI CFM, nzmp™) sin sabor', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/raw-series/100-whey-protein-isolate', formatoG: 500, precio: 18.99, pctActivo: 93, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.hsnstore.com/nutricion-deportiva/proteinas/whey/aislados-de-suero', coa: null, aminograma: 'declarado', origenDeclarado: true, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: [], azucaresG: 1.2, aditivos: 'pocos', ingredientes: 'Aislado de suero, lecitina de girasol', nota: 'Precio de oferta del formato de 500 g en HSN.' }),
  whey({ id: 'hsn-evolate-500g', fuente: 'aislado', nombre: 'Evolate 2.0 Whey Isolate CFM', marca: 'HSN', tipo: 'Aislado (WPI CFM, nzmp™)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evolate-2-0-whey-isolate-cfm', formatoG: 500, precio: 18.99, pctActivo: 84, fechaPrecio: '2026-12-20', fuentePrecio: 'https://www.globerada.com/precios/hsn-evolate-20-whey-isolate-cfm-500g.html', coa: true, aminograma: 'laboratorio', origenDeclarado: true, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 1.1, aditivos: 'pocos', ingredientes: 'Aislado de suero, aromas, cacao desgrasado, lecitina de girasol, sal, goma xantana, enzimas digestivas, sucralosa (chocolate)', nota: 'La proteína va de 75 a 90 g/100 g según sabor; usamos la de su tabla (84).' }),
  whey({ id: 'hsn-evolate-sin-edulc-500g', fuente: 'aislado', nombre: 'Evolate 2.0 sin edulcorantes', marca: 'HSN', tipo: 'Aislado (WPI CFM)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evolate-2-0-whey-isolate-cfm-sin-edulcorantes', formatoG: 500, precio: 18.99, pctActivo: 78, fechaPrecio: '2026-12-21', fuentePrecio: 'https://www.hsnstore.com/nutricion-deportiva/proteinas/whey/aislados-de-suero', coa: null, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: [], azucaresG: 1, aditivos: 'pocos', ingredientes: 'Aislado de suero, cacao, café, aromas naturales, lecitina de girasol, sal, enzimas digestivas, goma xantana (chocolate)', nota: 'Con sabor pero sin sucralosa, estevia ni polioles.' }),
  whey({ id: 'hsn-evocasein-2kg', fuente: 'caseina', nombre: 'Evocasein 2.0 (caseína micelar)', marca: 'HSN', tipo: 'Caseína micelar', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evocasein-2-0-caseina-micelar-digezyme', formatoG: 2000, precio: 31.99, pctActivo: 82, fechaPrecio: '2026-10-25', fuentePrecio: 'https://www.globerada.com/precios/hsn-evocasein-20-caseina-micelar-digezyme-2kg.html', coa: null, origenDeclarado: false, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 1.3, aditivos: 'pocos', ingredientes: 'Caseína micelar, café, aromas, sal, goma xantana, enzimas digestivas, sucralosa' }),
  whey({ id: 'on-gsw-2015g-decathlon', fuente: 'mezcla', nombre: 'Gold Standard 100% Whey', marca: 'Optimum Nutrition', tipo: 'Mezcla aislado + concentrado', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/proteina-100percent-suero-doble-chocolate-gold-standard-2-015-kg/387380/g122m9034077', formatoG: 2015, precio: 99.99, pctActivo: 77, fechaPrecio: '2026-12-21', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, aminograma: 'declarado', origenDeclarado: true, edulcorantes: ['acesulfamo K'], azucaresG: 3.3, aditivos: 'pocos', ingredientes: 'Aislado y concentrado de suero, péptidos de suero, lecitina de soja, cacao, aromas, acesulfamo K' }),
  whey({ id: 'on-gs-isolate-930g', fuente: 'aislado', nombre: 'Gold Standard 100% Isolate', marca: 'Optimum Nutrition', tipo: 'Aislado + aislado hidrolizado', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/whey-isolate-aislado-aislado-100percent-gold-standard-930-g-vainilla/f3603ca2-0ae6-4949-b49b-38fb957b820b/g116', formatoG: 930, precio: 60.99, pctActivo: 83, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 1.1, aditivos: 'pocos', ingredientes: 'Aislado de suero y aislado hidrolizado (95 %), lecitina de soja, aromas, goma xantana, sucralosa, curcumina (vainilla)', nota: 'Vendido por Fitadium en Decathlon.' }),
  whey({ id: 'wellbeinn-isolate-1kg', fuente: 'aislado', nombre: 'Whey Isolate sin azúcares', marca: 'Wellbeinn', tipo: 'Aislado (WPI CFM)', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/proteina-whey-isolate-wellbeinn-proteinn-sin-azucares-chocolate-1-kg/7fabfbf6-459c-4ca8-b6e2-5747f6c6798d/g122', formatoG: 1000, precio: 35.95, pctActivo: 86, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: false, azucaresG: 2.5, nota: 'La ficha de Decathlon no publica la lista de ingredientes; dice 89 % de pureza pero su tabla da 86 g/100 g.' }),
  whey({ id: 'myprotein-clear-whey-500g', fuente: 'hidrolizado', nombre: 'Clear Whey Isolate', marca: 'Myprotein', tipo: 'Hidrolizado de suero ("clear")', tienda: 'Myprotein', url: 'https://www.myprotein.es/sports-nutrition/clear-whey-isolate/12081395.html', formatoG: 500, precio: 39.99, pctActivo: 80, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, terceros: 'Informed Choice', edulcorantes: ['sucralosa'], azucaresG: 1, aditivos: 'pocos', ingredientes: 'Hidrolizado de suero (86-97 %), ácidos cítrico y fosfórico, aromas, fosfato monosódico, sucralosa (lima-limón)', nota: 'Tipo refresco, no batido. Algunos sabores añaden acesulfamo K y colorantes.' }),
  whey({ id: 'bulk-isolate90-1kg', fuente: 'aislado', nombre: 'Pure Whey Isolate 90', marca: 'Bulk', tipo: 'Aislado (WPI)', tienda: 'Amazon', url: 'https://www.bulk.com/es/pura-proteina-de-suero-aislada-al-90.html', formatoG: 1000, precio: 54.99, pctActivo: 81, fechaPrecio: '2026-07-13', fuentePrecio: 'https://www.globerada.com/precios/bulk-pure-whey-isolat-90-1000g.html', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 1.4, aditivos: 'pocos', ingredientes: 'Aislado de suero, cacao, aromas, goma xantana, lecitina de girasol, sucralosa (chocolate)' }),
  whey({ id: 'bulk-daily-whey-900g', fuente: 'mezcla', nombre: 'Daily Whey Protein', marca: 'Bulk', tipo: 'Mezcla suero + leche + soja', tienda: 'Bulk', url: 'https://www.bulk.com/es/products/proteina-basica/bpb-vwhe', formatoG: 900, precio: 24.99, pctActivo: 57, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 23, aditivos: 'pocos', ingredientes: 'Concentrado de suero, aislado de proteína de leche, aislado de soja, aromas, betacaroteno, goma xantana, lecitina de girasol, sucralosa', nota: 'Solo 57 g de proteína y 23 g de azúcares por 100 g. Precio "desde" de su web (formato más pequeño).' }),
  whey({ id: 'bulk-caseina-500g', fuente: 'caseina', nombre: 'Caseína Micelar', marca: 'Bulk', tipo: 'Caseína micelar', tienda: 'Bulk', url: 'https://www.bulk.com/es/caseina-micelar.html', formatoG: 500, precio: 21.99, pctActivo: 77, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 2.5, aditivos: 'pocos', ingredientes: 'Caseína micelar, cacao, aroma, sucralosa', nota: 'Precio "desde" de su web (formato más pequeño).' }),
  whey({ id: 'bulk-vegana-500g', fuente: 'vegetal', nombre: 'Mezcla Vegana Completa', marca: 'Bulk', tipo: 'Guisante + soja + haba + quinoa', tienda: 'Bulk', url: 'https://www.bulk.com/es/mezcla-vegana-completa.html', formatoG: 500, precio: 12.99, pctActivo: 76, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['glucósidos de esteviol', 'sucralosa'], azucaresG: 0.1, aditivos: 'pocos', ingredientes: 'Aislados de guisante, soja y haba, harina de quinoa, linaza desgrasada, aromas, estevia, sucralosa', nota: 'Precio "desde" de su web (formato más pequeño).' }),
  whey({ id: 'weider-vegana-750g', fuente: 'vegetal', nombre: 'Proteína Vegana', marca: 'Weider', tipo: 'Guisante (Pisane®) + arroz', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/proteina-vegetal-vegana-chocolate-750-g/X8845929/g122m8845929', formatoG: 750, precio: 29.99, pctActivo: 71, fechaPrecio: '2026-12-21', coa: null, origenDeclarado: true, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['glucósidos de esteviol'], azucaresG: 0, aditivos: 'pocos', ingredientes: 'Aislado de guisante Pisane® (81 %), concentrado de arroz, cacao, mezcla de cereales y semillas, aroma, fibra de acacia, maltodextrina, estevia, vitamina B12' }),
  whey({ id: 'myprotein-vegan-blend-1kg', fuente: 'vegetal', nombre: 'Vegan Protein Blend', marca: 'Myprotein', tipo: 'Guisante + haba', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5782-mezcla-de-proteinas-veganas-1-kg.html', formatoG: 1000, precio: 29.99, pctActivo: 71, fechaPrecio: '2026-11-15', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 0, aditivos: 'pocos', ingredientes: 'Aislados de guisante y haba, aromas, crema de girasol, goma xantana, cacao, sucralosa (chocolate)', nota: 'Entre 70 y 73 g de proteína por 100 g según sabor.' }),

  // ── Omega-3 (formatoG = gramos de EPA+DHA del bote, calculado)
  omega({ id: 'hsn-ultra-omega3-tg-120', nombre: 'Ultra Omega-3 TG (IFOS) 1000 mg', marca: 'HSN', tipo: 'Aceite de pescado concentrado, triglicérido', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/essential-series/ultra-omega-3-tg-ifos-1000mg-120-perlas', capsulas: 120, epaMg: 350, dhaMg: 250, forma: 'TG', precio: 16.19, fechaPrecio: '2026-12-21', coa: true, contaminantes: true, terceros: 'IFOS', origenDeclarado: false, nota: 'Precio de oferta (PVP 29,99 €). Certificación IFOS con resultados por lote en la web del certificador. No indica la especie de pescado.' }),
  omega({ id: 'lifepro-omega3-pro-ifos-90', nombre: 'Omega 3 Pro IFOS TG 36/24', marca: 'Life Pro', tipo: 'Aceite de pescado concentrado, triglicérido', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/mp/life-pro-omega-3-pro-ifos-tg-36-24-90-caps-epa-dha-alta-pureza/d9cfeb40-10ab-4e0e-919b-f8241e18dde9/g78', capsulas: 90, epaMg: 360, dhaMg: 240, forma: 'TG', precio: 27.9, fechaPrecio: '2026-12-21', coa: true, contaminantes: true, terceros: 'IFOS', origenDeclarado: null }),
  omega({ id: 'nutrielement-epax-60', nombre: 'Omega 3 Epax®', marca: 'Nutrielement', tipo: 'Aceite de pescado salvaje Epax®', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5372-omega-3-epax-60-caps.html', capsulas: 60, epaMg: 270, dhaMg: 180, precio: 18.9, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: true, nota: 'Declara TOTOX < 3, sin certificado publicado. La ficha da dos cifras distintas de EPA+DHA (450 o 570 mg por cápsula): usamos la más baja.' }),
  omega({ id: 'nutrielement-epax-120', nombre: 'Omega 3 Epax®', marca: 'Nutrielement', tipo: 'Aceite de pescado salvaje Epax®', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5281-omega-3-epax-120-capsulas.html', capsulas: 120, epaMg: 270, dhaMg: 180, precio: 29.95, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: true, nota: 'La ficha da dos cifras distintas de EPA+DHA (450 o 570 mg por cápsula): usamos la más baja.' }),
  omega({ id: 'biotech-omega3-tg-60', nombre: 'Triglicéridos Omega 3', marca: 'BioTechUSA', tipo: 'Aceite de pescado, triglicérido', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/6204-trigliceridos-omega-3-60-capsulas.html', capsulas: 60, epaMg: 200, dhaMg: 150, forma: 'TG', precio: 24.9, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: null }),
  omega({ id: 'myprotein-omega3-90', nombre: 'Omega-3 esencial', marca: 'Myprotein', tipo: 'Aceite de pescado 1000 mg (18/12)', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5789-omega-3-esencial-90-capsulas.html', capsulas: 90, epaMg: 180, dhaMg: 120, precio: 9.75, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: null }),
  omega({ id: 'myprotein-omega3-250', nombre: 'Omega-3', marca: 'Myprotein', tipo: 'Aceite de pescado 1000 mg (18/12)', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5479-omega-3-250-caps.html', capsulas: 250, epaMg: 180, dhaMg: 120, precio: 31.99, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: null }),
  omega({ id: 'masmusculo-omega3-120', nombre: 'Omega 3 (3000 mg)', marca: 'Masmusculo', tipo: 'Aceite de pescado 1000 mg (18/12)', tienda: 'Decathlon', url: DEC_OMEGA, capsulas: 120, epaMg: 180, dhaMg: 120, precio: 9.9, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: null, nota: 'EPA y DHA deducidos de su ficha: 18 % EPA y 12 % DHA, 3.000 mg en 3 perlas.' }),
  omega({ id: 'masmusculo-omega3-200', nombre: 'Omega 3 (3000 mg)', marca: 'Masmusculo', tipo: 'Aceite de pescado 1000 mg (18/12)', tienda: 'Decathlon', url: DEC_OMEGA, capsulas: 200, epaMg: 180, dhaMg: 120, precio: 12.65, fechaPrecio: '2026-12-21', coa: null, contaminantes: null, origenDeclarado: null, nota: 'EPA y DHA deducidos de su ficha: 18 % EPA y 12 % DHA, 3.000 mg en 3 perlas.' }),
  // ── Ampliación 22/12/2026: más marcas de proteína
  whey({ id: 'hsn-evoegg-500g', fuente: 'huevo', nombre: 'Evoegg 2.0 (albúmina de huevo)', marca: 'HSN', tipo: 'Albúmina de huevo', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evoegg-2-0-albumina-de-huevo', formatoG: 500, precio: 11.2, pctActivo: 77, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 0.1, aditivos: 'pocos', ingredientes: 'Albúmina de huevo en polvo, cacao desgrasado, aromas, gomas guar y xantana, sucralosa, sal (chocolate)', nota: 'Sin lactosa: alternativa si no toleras la leche. Precio "desde" de HSN (formato de 500 g).' }),
  whey({ id: 'weider-isolate-cfm-2kg', fuente: 'aislado', nombre: 'Isolate Whey 100 CFM', marca: 'Weider', tipo: 'Aislado (WPI CFM)', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/6004-isolate-whey-100-cfm-2-kg.html', formatoG: 2000, precio: 119.9, pctActivo: 83, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: ['acesulfamo K', 'sucralosa', 'glucósidos de esteviol'], azucaresG: 1, aditivos: 'pocos', ingredientes: 'Aislado de suero, aromas, gomas guar y xantana, lecitina de soja, sal, enzimas DigeZyme®, acesulfamo K, sucralosa, estevia (chocolate)', nota: 'Proteína calculada a partir de la ración de 30 g del sabor chocolate (80-87 % según sabor).' }),
  whey({ id: 'applied-isoxp-1800g', fuente: 'aislado', nombre: 'ISO-XP', marca: 'Applied Nutrition', tipo: 'Aislado (WPI)', tienda: 'Fitadium', url: 'https://www.fitadium.com/es/5626-iso-xp-1800g.html', formatoG: 1800, precio: 100.95, pctActivo: 88, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: true, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], azucaresG: 0.8, aditivos: 'pocos', ingredientes: 'Aislado de suero, lecitina de girasol, aroma natural, sucralosa (vainilla)', nota: 'Proteína calculada a partir de la ración de 25 g (22,1 g de proteína).' }),
  whey({ id: 'bulk-informed-whey-2270g', fuente: 'mezcla', nombre: 'Informed Whey', marca: 'Bulk', tipo: 'Aislado + concentrado', tienda: 'Bulk', url: 'https://www.bulk.com/es/informed-whey.html', formatoG: 2270, precio: 99.99, pctActivo: 81, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: false, contaminantes: null, etiquetaClara: true, terceros: 'Informed Sport', edulcorantes: ['sucralosa'], azucaresG: 4.5, aditivos: 'pocos', ingredientes: 'Aislado y concentrado de suero, leucina, péptidos de glutamina (trigo), aromas, rojo de remolacha, lecitina de soja, goma xantana, ácido cítrico, enzimas, sucralosa, probiótico Bacillus coagulans', nota: 'Cada lote se analiza para sustancias prohibidas (Informed Sport). Lleva leucina y glutamina añadidas.' }),
  whey({ id: 'scitec-whey-pro-920g', fuente: 'mezcla', nombre: '100% Whey Protein Professional', marca: 'Scitec Nutrition', tipo: 'Concentrado + aislado', tienda: 'Promofarma', url: 'https://www.promofarma.com/en/scitec-nutrition-100-whey-protein-professional-vainilla-920g/p-772701', formatoG: 920, precio: 36.16, pctActivo: 73, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: false, contaminantes: null, etiquetaClara: true, edulcorantes: ['acesulfamo K', 'otro sin especificar'], azucaresG: 4.7, aditivos: 'pocos', ingredientes: 'Concentrado de proteína de leche, aislado de suero, lecitina de soja, aromas, sal, L-glutamina, leucina, taurina, goma xantana, bromelina, papaína, edulcorantes', nota: 'Sin stock al consultar (3,93 €/100 g). Lleva glutamina, leucina y taurina añadidas.' }),
  whey({ id: 'biotech-pure-whey-2270g', fuente: 'mezcla', nombre: '100% Pure Whey', marca: 'BioTechUSA', tipo: 'Concentrado + aislado', tienda: 'Nutritienda', url: 'https://www.nutritienda.com/es/biotech-usa/pure-whey-100-2270g', formatoG: 2270, precio: 74.9, pctActivo: 80, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, azucaresG: 5.8, nota: 'Sin stock al consultar. Proteína y azúcares del sabor fresa (Open Food Facts); falta la lista de ingredientes.' }),
  whey({ id: 'weider-premium-whey-500g', fuente: 'mezcla', nombre: 'Premium Whey', marca: 'Weider', tipo: 'Concentrado + aislado', tienda: 'Nutritienda', url: 'https://www.nutritienda.com/es/weider/premium-whey', formatoG: 500, precio: 26.59, pctActivo: 78, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: false, sinAminoAnadidos: false, contaminantes: null, etiquetaClara: true, edulcorantes: ['acesulfamo K', 'sucralosa', 'glucósidos de esteviol'], azucaresG: 4.8, aditivos: 'pocos', ingredientes: 'Concentrado de suero (66 %), aislado de suero (20 %), L-glutamina (6,7 %), cacao, aroma, lecitina de soja, edulcorantes, vitamina B6 (chocolate-turrón)', nota: 'Sin stock al consultar. Un 6,7 % es glutamina añadida, que cuenta como proteína en la etiqueta.' }),
  whey({ id: 'nutrisport-whey-gold-2kg', fuente: 'concentrado', nombre: 'Whey Gold Protein', marca: 'Nutrisport', tipo: 'Concentrado (WPC, Lacprodan®)', tienda: 'Nutritienda', url: 'https://www.nutritienda.com/es/nutrisport/whey-gold-protein-2000g', formatoG: 2000, precio: 62, pctActivo: 75, fechaPrecio: '2026-12-22', coa: null, origenDeclarado: true, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, edulcorantes: ['sucralosa'], aditivos: 'pocos', ingredientes: 'Concentrado de suero Lacprodan® (Arla), aromas, sucralosa, enzimas DigeZyme®', nota: 'Proteína del sabor chocolate (75 g/100 g); la tienda no publica la tabla completa.' }),
];

/** € por kg de lo que de verdad importa: proteína real en whey, producto en creatina, EPA+DHA en omega-3. */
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
    // (con sabor: 18; mezclas en las que la creatina es menos del 60 % del polvo: 5)
    [pura ? 35 : (p.pctActivo ?? 100) < 60 ? 5 : 18, 35, false],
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

function criteriosOmega3(p: Producto): Criterio[] {
  const mg = (p.epaMg ?? 0) + (p.dhaMg ?? 0);
  return [
    // EPA+DHA por cápsula (concentración: menos cápsulas para la misma dosis)
    [mg >= 600 ? 25 : mg >= 500 ? 21 : mg >= 400 ? 17 : mg >= 300 ? 13 : 8, 25, false],
    // Oxidación (peróxidos, anisidina, TOTOX) publicada por lote o certificada
    bool(p.coa, 25, 10),
    // Contaminantes (metales pesados, dioxinas, PCB) publicados
    bool(p.contaminantes, 15, 6),
    // Forma química declarada: triglicérido (TG/rTG) mejor absorbida en ayunas que éster etílico
    p.forma === 'TG' || p.forma === 'rTG' ? [10, 10, false] : p.forma === 'EE' ? [6, 10, false] : [5, 10, true],
    // Origen del aceite declarado (especie, proveedor como Epax®…)
    bool(p.origenDeclarado, 10, 5),
    // Certificación de terceros (IFOS…)
    [p.terceros ? 15 : 0, 15, false],
  ];
}

/** Peso del precio en la nota total; el resto (75 %) es calidad. */
const PESO_PRECIO = 0.25;

export interface Puntuacion { calidad: number; ptsPrecio: number; total: number; pendientes: number }

/** Calidad (0-100, sin precio), puntos de precio (0-100) y nota total (0-100: 75 % calidad + 25 % precio). */
export function puntuar(p: Producto, todos: Producto[] = productos): Puntuacion {
  const crit = p.categoria === 'creatina' ? criteriosCreatina(p) : p.categoria === 'omega3' ? criteriosOmega3(p) : criteriosWhey(p);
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

export interface InfoCategoria {
  nombre: string;
  unidad: string;
  guia?: string;
  /** Divide el € por kg para mostrarlo en otra unidad (1000 = € por gramo). */
  escala?: number;
  /** Coste de una dosis de referencia: kg de principio activo y texto. Si falta, el comparador usa su valor por defecto. */
  dosis?: { kg: number; texto: string };
}

export const categorias: Record<Categoria, InfoCategoria> = {
  creatina: { nombre: 'Creatina', unidad: '€/kg de creatina', guia: '/guias/mejor-creatina-monohidrato/' },
  proteina: { nombre: 'Proteína', unidad: '€/kg de proteína real', guia: '/guias/mejor-proteina-whey-calidad-precio/' },
  omega3: { nombre: 'Omega-3', unidad: '€/g de EPA+DHA', guia: '/guias/omega-3-como-elegir/', escala: 1000, dosis: { kg: 0.001 * 30, texto: 'al mes (1 g de EPA+DHA al día)' } },
};
