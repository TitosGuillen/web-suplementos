// Páginas pensadas para una búsqueda concreta de Google. Las cifras salen siempre de productos.ts.
import { productos, eurosPorKgActivo, puntuar, type Producto, type Categoria } from './productos';

export interface PaginaComparador {
  slug: string; // /comparador/<slug>/
  corto: string; // texto del enlace en el pie
  h1: string;
  title: string;
  description: string;
  intro: string;
  categoria: Categoria;
  filtro?: (p: Producto) => boolean;
  /** Parámetros para abrir el comparador interactivo ya filtrado. */
  params: string;
  claves: string[]; // HTML
  calculadora?: [string, string];
}

export const paginasComparador: PaginaComparador[] = [
  {
    slug: 'proteina', corto: 'Proteínas calidad/precio', categoria: 'proteina', params: 'cat=proteina',
    h1: 'Mejor proteína calidad/precio',
    title: 'Mejor proteína calidad/precio: € por kg de proteína real',
    description: 'Proteínas en polvo vendidas en España ordenadas por calidad y por lo que cuesta cada kg de proteína real, no cada kg de polvo. Precios con fecha y método público.',
    intro: 'Dos botes con el mismo precio por kilo pueden llevar cantidades de proteína muy distintas. Por eso aquí se ordenan por calidad y por lo que pagas por cada kilo de proteína real.',
    claves: [
      '<strong>€ por kg de proteína real</strong> = precio ÷ kg del bote ÷ (% de proteína ÷ 100). Es la cifra que permite comparar botes de tamaños y porcentajes distintos.',
      '<strong>La nota</strong> es un 75 % calidad (proteína por 100 g, edulcorantes y aditivos, aminograma, análisis publicados) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
      '<strong>El tamaño cuenta.</strong> Los formatos grandes suelen salir mejor por kilo: compara el mismo tamaño antes de decidir entre dos marcas.',
    ],
    calculadora: ['/calculadoras/precio-proteina/', '¿Tu bote no está? Calcula su precio por kg de proteína real'],
  },
  {
    slug: 'proteina-aislada', corto: 'Proteína aislada', categoria: 'proteina', filtro: (p) => p.fuente === 'aislado', params: 'cat=proteina&tipo=aislado',
    h1: 'Proteína aislada: calidad y precio',
    title: 'Proteína aislada (whey isolate): comparativa de precio real',
    description: 'Aislados de suero (whey isolate) vendidos en España, ordenados por calidad y por € por kg de proteína real. Con % de proteína, azúcares y fecha de cada precio.',
    intro: 'Los aislados de suero llevan más proteína y menos lactosa que un concentrado. Aquí ves cuánto cuesta cada uno por kilo de proteína real.',
    claves: [
      '<strong>¿Es sin lactosa?</strong> Un aislado lleva poca, pero no siempre cero. Si eres intolerante, busca "sin lactosa" en la etiqueta del producto concreto.',
      '<strong>Si la lactosa no te da problemas</strong>, compara antes con el resto en la <a href="/comparador/proteina/">lista completa de proteínas</a>: un concentrado puede salir más barato por kg de proteína.',
      '<strong>La nota</strong> es un 75 % calidad y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
    calculadora: ['/calculadoras/precio-proteina/', '¿Tu bote no está? Calcula su precio por kg de proteína real'],
  },
  {
    slug: 'creatina', corto: 'Creatina: precio por kg', categoria: 'creatina', params: 'cat=creatina',
    h1: 'Creatina: precio por kilo y calidad',
    title: 'Creatina monohidrato barata: precio por kg y calidad',
    description: 'Creatinas monohidrato vendidas en España ordenadas por calidad y por precio por kilo: con o sin Creapure®, con o sin análisis publicados. Precios con fecha.',
    intro: 'La creatina monohidrato es la misma molécula en todas las marcas. Lo que cambia es el precio, el origen de la materia prima y si la marca publica análisis.',
    claves: [
      '<strong>Precio por kilo.</strong> Los botes de 250–300 g suelen salir mucho más caros por kilo que los de 1 kg.',
      '<strong>Con sabor</strong> pagas también aromas, edulcorantes y otros ingredientes: mira cuántos gramos de creatina lleva cada toma.',
      '<strong>La nota</strong> es un 75 % calidad (composición, origen, análisis por lote, sello antidopaje) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
    calculadora: ['/calculadoras/creatina/', 'Calcula tu dosis y cuánto te dura el bote'],
  },
  {
    slug: 'creatina-creapure', corto: 'Creatina Creapure®', categoria: 'creatina', filtro: (p) => p.creapure === true, params: 'cat=creatina',
    h1: 'Creatina Creapure®: qué marca sale más barata',
    title: 'Creatina Creapure® más barata: precio por kg por marca',
    description: 'Creatinas con sello Creapure® vendidas en España, ordenadas por calidad y por precio por kilo. Misma materia prima, precios muy distintos. Precios con fecha.',
    intro: 'Creapure® es una marca de creatina monohidrato fabricada en Alemania que usan muchas tiendas en sus botes. La materia prima es la misma, así que aquí el precio por kilo pesa mucho.',
    claves: [
      '<strong>Qué aporta:</strong> un origen conocido. La molécula es la misma que la de cualquier otra creatina monohidrato.',
      '<strong>¿Merece la pena?</strong> Compáralo con las genéricas en la <a href="/comparador/creatina/">lista completa de creatinas</a>, sobre todo con las que publican análisis por lote.',
      '<strong>La nota</strong> es un 75 % calidad y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
    calculadora: ['/calculadoras/creatina/', 'Calcula tu dosis y cuánto te dura el bote'],
  },
  {
    slug: 'omega-3', corto: 'Omega-3: precio real', categoria: 'omega3', params: 'cat=omega3',
    h1: 'Omega-3: calidad y precio por gramo de EPA+DHA',
    title: 'Mejor omega-3 calidad/precio: € por gramo de EPA+DHA',
    description: 'Cápsulas de omega-3 vendidas en España ordenadas por calidad y por lo que cuesta cada gramo de EPA+DHA, no cada cápsula. Precios con fecha y método público.',
    intro: '"1.000 mg de aceite de pescado" no son 1.000 mg de omega-3. Aquí se comparan por lo que cuentan: los gramos de EPA y DHA que lleva el bote.',
    claves: [
      '<strong>€ por gramo de EPA+DHA</strong> = precio ÷ (cápsulas × mg de EPA+DHA por cápsula ÷ 1.000).',
      '<strong>La nota</strong> es un 75 % calidad (concentración, oxidación, contaminantes, forma, origen y certificación) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
  },
  {
    slug: 'vitamina-d', corto: 'Vitamina D: precio real', categoria: 'vitaminaD', params: 'cat=vitaminaD',
    h1: 'Vitamina D: calidad y precio por dosis real',
    title: 'Mejor vitamina D3 calidad/precio: comparativa',
    description: 'Vitamina D3 vendida en España, ordenada por calidad y por lo que cuesta cada mg de vitamina D, no cada bote. Con µg y UI por unidad y la fecha de cada precio.',
    intro: 'Un bote de 1.000 UI y otro de 4.000 UI no se comparan por el precio del envase. Aquí ves lo que cuesta la vitamina D que llevan y cuánta aporta cada perla o cápsula.',
    claves: [
      '<strong>1 µg = 40 UI.</strong> 25 µg son 1.000 UI. La columna "Por unidad" muestra las dos cifras.',
      '<strong>Más dosis no es mejor.</strong> El máximo diario tolerable para adultos es de 100 µg (4.000 UI), según la <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10407748" rel="noopener" target="_blank">EFSA</a>. Una cápsula de 125 µg ya lo supera, y por eso puntúa menos.',
      '<strong>€ por mg de vitamina D</strong> = precio ÷ (unidades × µg por unidad ÷ 1.000). Sale más bajo en las dosis altas: elige primero la dosis que necesitas y compara después.',
      '<strong>La nota</strong> es un 75 % calidad (D3 o D2, dosis, si va en aceite, ingredientes, origen y análisis) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
  },
  {
    slug: 'magnesio', corto: 'Magnesio: precio real', categoria: 'magnesio', params: 'cat=magnesio',
    h1: 'Magnesio: calidad y precio por gramo real',
    title: 'Mejor magnesio calidad/precio: citrato y bisglicinato',
    description: 'Magnesio vendido en España (citrato y bisglicinato), ordenado por calidad y por lo que cuesta cada gramo de magnesio elemental. Precios con fecha y método público.',
    intro: '"1.000 mg de citrato de magnesio" son solo unos 160 mg de magnesio. Aquí se compara el magnesio elemental, que es el que cuenta.',
    claves: [
      '<strong>Magnesio elemental:</strong> es el magnesio que hay de verdad en cada cápsula, sin contar la sustancia a la que va unido. Es la cifra de la columna "Por unidad".',
      '<strong>€ por gramo de magnesio elemental</strong> = precio ÷ (unidades × mg de magnesio por unidad ÷ 1.000).',
      '<strong>Máximo en suplementos:</strong> 250 mg al día para adultos, según la EFSA. Por encima puede ser laxante.',
      '<strong>La nota</strong> es un 75 % calidad (forma, dosis diaria, magnesio por unidad, ingredientes y análisis) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
  },
  {
    slug: 'colageno', corto: 'Colágeno: precio por kg', categoria: 'colageno', params: 'cat=colageno',
    h1: 'Colágeno: calidad y precio por kilo real',
    title: 'Mejor colágeno calidad/precio: € por kg de colágeno',
    description: 'Colágeno en polvo vendido en España, ordenado por calidad y por lo que cuesta cada kg de colágeno real, sin contar aromas ni minerales. Precios con fecha.',
    intro: 'Algunos botes son colágeno puro y otros llevan menos de la mitad. Aquí se comparan por lo que cuesta cada kilo de colágeno, no cada kilo de polvo.',
    claves: [
      '<strong>€ por kg de colágeno</strong> = precio ÷ kg del bote ÷ (% de colágeno ÷ 100).',
      '<strong>Mira los gramos por toma.</strong> Los estudios en personas activas usan entre 5 y 15 g al día (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8521576" rel="noopener" target="_blank">Khatri et al., 2021</a>), y la mayoría los pagó la industria.',
      '<strong>No sustituye a la proteína</strong> para ganar músculo: para eso, mira la <a href="/comparador/proteina/">comparativa de proteínas</a>.',
      '<strong>La nota</strong> es un 75 % calidad (% de colágeno, ingredientes, origen, péptidos con estudios, contaminantes y certificación) y un 25 % precio. <a href="/metodologia/">Ver el método completo</a>.',
    ],
  },
];

/** Productos de una página, de mejor a peor nota (a igual nota, primero el más barato). */
export function productosDe(pag: PaginaComparador) {
  return productos
    .filter((p) => p.categoria === pag.categoria && (!pag.filtro || pag.filtro(p)))
    .map((p) => ({ ...p, eurKg: eurosPorKgActivo(p), ...puntuar(p) }))
    .sort((a, b) => b.total - a.total || a.eurKg - b.eurKg);
}

export interface Versus {
  slug: string; // /comparativas/<slug>/
  a: string; // id en productos.ts
  b: string;
  nombreA: string;
  nombreB: string;
  /** false = borrador: sale con aviso, noindex y fuera del sitemap. */
  publicado: boolean;
  elegirA: string;
  elegirB: string;
}

export const versus: Versus[] = [
  {
    slug: 'evowhey-vs-evobasic', a: 'hsn-evowhey-2kg', b: 'hsn-evobasic-2kg', nombreA: 'Evowhey', nombreB: 'Evobasic', publicado: false,
    elegirA: 'prefieres más proteína en cada batido y no te importa pagar algo más por ella.',
    elegirB: 'buscas pagar lo menos posible por cada gramo de proteína.',
  },
  {
    slug: 'evowhey-vs-evolate', a: 'hsn-evowhey-2kg', b: 'hsn-evolate-500g', nombreA: 'Evowhey', nombreB: 'Evolate 2.0', publicado: false,
    elegirA: 'digieres bien los lácteos: es un concentrado y te sale más barato por gramo de proteína.',
    elegirB: 'prefieres un aislado, con más proteína y menos azúcares (la lactosa es un azúcar).',
  },
  {
    slug: 'evowhey-vs-impact-whey', a: 'hsn-evowhey-2kg', b: 'myprotein-impact-900g', nombreA: 'HSN Evowhey', nombreB: 'Myprotein Impact Whey', publicado: false,
    elegirA: 'te importa sobre todo el precio por gramo de proteína.',
    elegirB: 'valoras el sello Informed Choice o la encuentras en una oferta que iguale el precio por kg de proteína.',
  },
  {
    slug: 'evobasic-vs-impact-whey', a: 'hsn-evobasic-2kg', b: 'myprotein-impact-900g', nombreA: 'HSN Evobasic', nombreB: 'Myprotein Impact Whey', publicado: false,
    elegirA: 'buscas pagar lo menos posible por gramo de proteína y prefieres menos azúcares.',
    elegirB: 'prefieres más proteína en cada batido o valoras el sello Informed Choice.',
  },
  {
    slug: 'evowhey-vs-gold-standard', a: 'hsn-evowhey-2kg', b: 'on-gsw-2270g', nombreA: 'HSN Evowhey', nombreB: 'ON Gold Standard Whey', publicado: false,
    elegirA: 'te importa sobre todo el precio por gramo de proteína.',
    elegirB: 'prefieres una mezcla con aislado, con menos azúcares.',
  },
  {
    slug: 'impact-whey-vs-gold-standard', a: 'myprotein-impact-900g', b: 'on-gsw-2270g', nombreA: 'Myprotein Impact Whey', nombreB: 'ON Gold Standard Whey', publicado: false,
    elegirA: 'quieres un envase pequeño o valoras el sello Informed Choice.',
    elegirB: 'te compensa comprar un envase grande y prefieres menos azúcares.',
  },
  {
    slug: 'evolate-vs-gold-standard-isolate', a: 'hsn-evolate-500g', b: 'on-gs-isolate-930g', nombreA: 'HSN Evolate 2.0', nombreB: 'ON Gold Standard Isolate', publicado: false,
    elegirA: 'valoras que publique el aminograma de laboratorio y el origen del suero.',
    elegirB: 'buscas algo más de proteína por cada 100 g, aunque la diferencia es pequeña.',
  },
];
