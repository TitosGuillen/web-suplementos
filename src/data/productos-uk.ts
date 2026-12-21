// Base de datos del comparador para Reino Unido (precios en libras).
import type { Producto } from './productos';

const PS_CREA = 'https://pricespy.co.uk/s/creatine-monohydrate-powder/';
const FRL = 'https://www.foodresearchlab.com/insights/market-trends/best-creatine-uk/';
const crea = (p: Omit<Producto, 'categoria' | 'pctActivo'>): Producto => ({ categoria: 'creatina', pctActivo: null, ...p });
const whey = (p: Omit<Producto, 'categoria'>): Producto => ({ categoria: 'proteina', ...p });

export const productosUK: Producto[] = [
  // ── Creatine monohydrate
  crea({ id: 'uk-myprotein-1kg', nombre: 'Creatine Monohydrate', marca: 'Myprotein', tipo: 'Monohydrate', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 1000, precio: 15.98, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/product.php?p=1558535', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-myprotein-250g', nombre: 'Creatine Monohydrate', marca: 'Myprotein', tipo: 'Monohydrate', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 250, precio: 6.85, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/product.php?p=1558535', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-4himher-500g', nombre: 'Creatine Monohydrate', marca: '4Him & Her', tipo: 'Monohydrate', tienda: 'PriceSpy (lowest shop)', url: PS_CREA, formatoG: 500, precio: 8.99, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-olimp-250g', nombre: 'Creatine Monohydrate Powder', marca: 'Olimp', tipo: 'Monohydrate', tienda: 'PriceSpy (lowest shop)', url: PS_CREA, formatoG: 250, precio: 7.75, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-activlab-300g', nombre: 'Creatine Monohydrate', marca: 'Activlab', tipo: 'Monohydrate', tienda: 'PriceSpy (lowest shop)', url: PS_CREA, formatoG: 300, precio: 8.27, fechaPrecio: '2026-12-21', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-scimx-250g', nombre: 'Creatine Monohydrate', marca: 'Sci-MX', tipo: 'Monohydrate', tienda: "Sainsbury's", url: FRL, formatoG: 250, precio: 10, fechaPrecio: '2026-11-20', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-applied-250g', nombre: 'Creatine Monohydrate', marca: 'Applied Nutrition', tipo: 'Monohydrate', tienda: 'Tesco', url: FRL, formatoG: 250, precio: 15, fechaPrecio: '2026-11-20', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-on-317g', nombre: 'Micronised Creatine Powder', marca: 'Optimum Nutrition', tipo: 'Monohydrate', tienda: 'Tesco', url: FRL, formatoG: 317, precio: 22, fechaPrecio: '2026-11-20', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-healthspan-500g', nombre: 'Elite All Blacks Creatine', marca: 'Healthspan', tipo: 'Monohydrate', tienda: 'Healthspan', url: FRL, formatoG: 500, precio: 44, fechaPrecio: '2026-11-20', creapure: false, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-myprotein-creapure-1kg', nombre: 'Creapure® Creatine', marca: 'Myprotein', tipo: 'Monohydrate (Creapure®)', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 1000, precio: 66.48, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/product.php?p=1558535', creapure: true, coa: null, etiquetaClara: true }),
  crea({ id: 'uk-maxi-creapure-250g', nombre: 'Creapure Creatine', marca: 'Maxi Nutrition', tipo: 'Monohydrate (Creapure®)', tienda: 'Boots', url: FRL, formatoG: 250, precio: 25, fechaPrecio: '2026-11-20', creapure: true, coa: null, etiquetaClara: true }),

  // ── Whey protein
  whey({ id: 'uk-myprotein-impact-2500g', nombre: 'Impact Whey Protein', marca: 'Myprotein', tipo: 'Concentrate (WPC)', tienda: 'OnBuy', url: 'https://pricespy.co.uk/beauty-health/health/dietary-supplements/protein-powders/myprotein-impact-whey-protein-2.5kg--p1744623', formatoG: 2500, precio: 89.99, pctActivo: 75, fechaPrecio: '2026-12-21', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, terceros: 'Informed Choice' }),
  whey({ id: 'uk-myprotein-impact-1kg', nombre: 'Impact Whey Protein', marca: 'Myprotein', tipo: 'Concentrate (WPC)', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 1000, precio: 38.99, pctActivo: 75, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/beauty-health/health/dietary-supplements/protein-powders/myprotein-impact-whey-protein-2.5kg--p1744623', coa: false, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true, terceros: 'Informed Choice' }),
  whey({ id: 'uk-on-gsw-2280g', nombre: 'Gold Standard 100% Whey', marca: 'Optimum Nutrition', tipo: 'Isolate + concentrate blend', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 2280, precio: 88.3, pctActivo: 77, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/beauty-health/health/dietary-supplements/protein-powders/optimum-nutrition-gold-standard-100-whey-2.27kg--p1201476', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true }),
  whey({ id: 'uk-on-gsw-900g', nombre: 'Gold Standard 100% Whey', marca: 'Optimum Nutrition', tipo: 'Isolate + concentrate blend', tienda: 'Amazon UK', url: 'https://www.amazon.co.uk/', formatoG: 900, precio: 35.54, pctActivo: 77, fechaPrecio: '2026-12-21', fuentePrecio: 'https://pricespy.co.uk/beauty-health/health/dietary-supplements/protein-powders/optimum-nutrition-gold-standard-100-whey-2.27kg--p1201476', coa: null, sinAminoAnadidos: null, contaminantes: null, etiquetaClara: true }),
];
