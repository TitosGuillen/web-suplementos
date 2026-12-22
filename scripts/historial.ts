// Histórico de precios del comparador (España): src/data/historial-precios.json
// Guarda, por producto, cada precio distinto con su fecha: { id: [[fecha, precio], ...] }.
//
// Uso:
//   npx tsx scripts/historial.ts           añade los precios actuales de productos.ts que hayan cambiado
//   npx tsx scripts/historial.ts --semilla rehace el histórico leyendo todas las versiones de productos.ts en git
//
// Ejecútalo después de cada revisión de precios, antes de hacer el commit.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { productos } from '../src/data/productos';

const RUTA = new URL('../src/data/historial-precios.json', import.meta.url);
type Historial = Record<string, [string, number][]>;

function anadir(h: Historial, id: string, fecha: string, precio: number) {
  const serie = (h[id] ??= []);
  const ultimo = serie.at(-1);
  if (ultimo && ultimo[1] === precio) return; // mismo precio: solo cuenta el primer día que se vio
  if (ultimo && ultimo[0] > fecha) return; // fecha anterior a la última guardada: se ignora
  if (ultimo && ultimo[0] === fecha) serie.pop(); // corrección del mismo día: manda la última
  serie.push([fecha, precio]);
}

/** Saca id, precio y fecha de cada producto de una versión antigua del fichero (texto). */
function leerVersion(texto: string): { id: string; precio: number; fecha: string }[] {
  return texto.split("({ id: '").slice(1).flatMap((trozo) => {
    const id = trozo.slice(0, trozo.indexOf("'"));
    const precio = /precio: ([\d.]+)/.exec(trozo)?.[1];
    const fecha = /fechaPrecio: '(\d{4}-\d{2}-\d{2})'/.exec(trozo)?.[1];
    return precio && fecha ? [{ id, precio: Number(precio), fecha }] : [];
  });
}

const semilla = process.argv.includes('--semilla');
const h: Historial = !semilla && existsSync(RUTA) ? JSON.parse(readFileSync(RUTA, 'utf8')) : {};

if (semilla) {
  const commits = execFileSync('git', ['log', '--reverse', '--format=%H', '--', 'src/data/productos.ts'], { encoding: 'utf8' }).trim().split('\n');
  for (const c of commits) {
    const texto = execFileSync('git', ['show', `${c}:src/data/productos.ts`], { encoding: 'utf8' });
    for (const p of leerVersion(texto)) anadir(h, p.id, p.fecha, p.precio);
  }
}
for (const p of productos) anadir(h, p.id, p.fechaPrecio, p.precio);

// Solo productos que siguen en el comparador, ordenados por id para que los cambios se lean bien en git.
const ids = new Set(productos.map((p) => p.id));
const limpio = Object.fromEntries(Object.keys(h).filter((id) => ids.has(id)).sort().map((id) => [id, h[id]]));
writeFileSync(RUTA, JSON.stringify(limpio, null, 0).replace(/\],"/g, '],\n"').replace(/^\{/, '{\n').replace(/\}$/, '\n}\n'));
const cambios = Object.values(limpio).filter((s) => s.length > 1).length;
console.log(`${Object.keys(limpio).length} productos en el histórico; ${cambios} con algún cambio de precio.`);
