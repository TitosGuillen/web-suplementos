// Base de datos de productos del comparador.
// Para añadir un producto: copia una entrada, rellena los datos y pon la fecha en que miraste el precio.
// - formatoG: gramos de producto del envase.
// - pctActivo: % de principio activo por 100 g (proteína en whey). En creatina monohidrato comparamos por kg de producto (null).
// - coa: true = publica certificado de análisis externo; false = no lo publica; null = pendiente de revisar.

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
  creapure?: boolean;
  coa: boolean | null;
  terceros?: string;
  fechaPrecio: string; // AAAA-MM-DD
  nota?: string;
}

const DEC = 'https://www.decathlon.es/es/salud-y-bienestar/creatina';

export const productos: Producto[] = [
  // ── Creatina monohidrato (precios de Decathlon España, incluidos vendedores externos, 21/12/2026)
  { id: 'masmusculo-200mesh-1kg', nombre: 'Creatina Monohidrato 200 Mesh', marca: 'Masmusculo', categoria: 'creatina', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC, formatoG: 1000, precio: 15.9, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'ostrovit-1kg', nombre: 'Creatine Monohydrate', marca: 'OstroVit', categoria: 'creatina', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC, formatoG: 1000, precio: 22.9, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'masmusculo-200mesh-sabores-500g', nombre: 'Creatina 200 Mesh (sabores)', marca: 'Masmusculo', categoria: 'creatina', tipo: 'Monohidrato 200 mesh con sabor', tienda: 'Decathlon', url: DEC, formatoG: 500, precio: 12.9, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'lifepro-200mesh-500g', nombre: 'Creatine Monohydrate 200 Mesh', marca: 'Life Pro', categoria: 'creatina', tipo: 'Monohidrato 200 mesh', tienda: 'Decathlon', url: DEC, formatoG: 500, precio: 19.9, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'masmusculo-creapure-1kg', nombre: 'Creatina Monohidrato Creapure', marca: 'Masmusculo', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 1000, precio: 51.57, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'masmusculo-creapure-500g', nombre: 'Creatina Monohidrato Creapure', marca: 'Masmusculo', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 500, precio: 27.01, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'dymatize-creapure-500g', nombre: 'Creatina Monohidrato Creapure', marca: 'Dymatize', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 500, precio: 34.99, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'decathlon-creapure-300g', nombre: 'Creatina Monohidrato Creapure', marca: 'Decathlon', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 300, precio: 21.99, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'on-creatina-317g', nombre: 'Creatina en polvo', marca: 'Optimum Nutrition', categoria: 'creatina', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC, formatoG: 317, precio: 24.99, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'weider-creapure-375g', nombre: 'Creatinas Premium 100% Creapure', marca: 'Weider', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 375, precio: 34.9, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'lifepro-creapure-250g', nombre: 'Creatine Creapure micronizada', marca: 'Life Pro', categoria: 'creatina', tipo: 'Monohidrato Creapure® micronizada', tienda: 'Decathlon', url: DEC, formatoG: 250, precio: 26.5, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: '226ers-creapure-300g', nombre: 'Creatine Creapure', marca: '226ERS', categoria: 'creatina', tipo: 'Monohidrato Creapure®', tienda: 'Decathlon', url: DEC, formatoG: 300, precio: 32.0, pctActivo: null, creapure: true, coa: null, fechaPrecio: '2026-12-21' },
  { id: 'amix-750g', nombre: 'Creatina Monohidratada', marca: 'Amix', categoria: 'creatina', tipo: 'Monohidrato', tienda: 'Decathlon', url: DEC, formatoG: 750, precio: 53.9, pctActivo: null, creapure: false, coa: null, fechaPrecio: '2026-12-21', nota: 'Formato de 500 g + 250 g gratis.' },

  // ── Proteína whey
  { id: 'hsn-evowhey-2kg', nombre: 'Evowhey Protein', marca: 'HSN', categoria: 'proteina', tipo: 'Concentrado (WPC)', tienda: 'HSN', url: 'https://www.hsnstore.com/marcas/sport-series/evowhey-protein-2-0', formatoG: 2000, precio: 59.99, pctActivo: 79, coa: true, terceros: 'Análisis de laboratorio publicados', fechaPrecio: '2026-10-01', nota: 'Precio de octubre de 2026 (sin stock al revisar en diciembre).' },
  { id: 'myprotein-impact-900g', nombre: 'Impact Whey Protein', marca: 'Myprotein', categoria: 'proteina', tipo: 'Concentrado (WPC)', tienda: 'Myprotein', url: 'https://myprotein.es/sports-nutrition/impact-whey-protein/10530943.html', formatoG: 900, precio: 39.99, pctActivo: 75, coa: false, terceros: 'Informed Choice', fechaPrecio: '2026-12-21' },
  { id: 'decathlon-whey-1500g', nombre: 'Whey Proteína chocolate', marca: 'Decathlon', categoria: 'proteina', tipo: 'WPC + leche desnatada', tienda: 'Decathlon', url: 'https://www.decathlon.es/es/p/whey-proteina-chocolate-1-5-kg/349426/g122m8828117', formatoG: 1500, precio: 64.99, pctActivo: 70, coa: false, terceros: 'Controles internos', fechaPrecio: '2026-12-21' },
];

/** € por kg de lo que de verdad importa: proteína real en whey, producto en creatina. */
export function eurosPorKgActivo(p: Producto): number {
  const kg = p.formatoG / 1000;
  const factor = p.pctActivo ? p.pctActivo / 100 : 1;
  return p.precio / kg / factor;
}

export const categorias: Record<Categoria, { nombre: string; unidad: string; guia: string }> = {
  creatina: { nombre: 'Creatina', unidad: '€/kg de creatina', guia: '/guias/mejor-creatina-monohidrato/' },
  proteina: { nombre: 'Proteína whey', unidad: '€/kg de proteína real', guia: '/guias/mejor-proteina-whey-calidad-precio/' },
};
