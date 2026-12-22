// Lista los productos del comparador para la revisión semanal de precios, del precio más antiguo al más reciente.
// Uso: npx tsx scripts/precios.ts [días]   (por defecto, solo los de más de 6 días)
import { productos } from '../src/data/productos';
import { productosUK } from '../src/data/productos-uk';

const dias = Number(process.argv[2] ?? 6);
const hoy = Date.now();
const filas = [...productos.map((p) => ({ ...p, pais: 'ES' })), ...productosUK.map((p) => ({ ...p, pais: 'UK' }))]
  .map((p) => ({ ...p, edad: Math.floor((hoy - new Date(p.fechaPrecio).getTime()) / 86400000) }))
  .filter((p) => p.edad > dias)
  .sort((a, b) => b.edad - a.edad);
for (const p of filas) {
  console.log([p.pais, p.id, `${p.precio}`, p.fechaPrecio, `${p.edad} días`, p.tienda, p.url ?? '', p.fuentePrecio ?? ''].join(' | '));
}
console.log(`\n${filas.length} productos con precio de hace más de ${dias} días.`);
