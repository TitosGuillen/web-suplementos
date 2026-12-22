// Cambios de precio a partir del histórico (src/data/historial-precios.json, lo actualiza scripts/historial.ts).
import historial from '../data/historial-precios.json';

const h = historial as Record<string, [string, number][]>;

export interface CambioPrecio {
  /** Precio anterior distinto del actual y su fecha. */
  antes: number;
  fechaAntes: string;
  /** Variación en % respecto al precio anterior (negativo = bajada). */
  pct: number;
  /** El precio actual es el más bajo que tenemos registrado (con al menos dos precios). */
  minimo: boolean;
}

/** Último cambio de precio de un producto, o null si solo tenemos un precio. */
export function cambioPrecio(id: string, precio: number): CambioPrecio | null {
  const serie = h[id];
  if (!serie || serie.length < 2) return null;
  const previos = serie.filter(([, p]) => p !== precio);
  const anterior = previos.at(-1);
  if (!anterior) return null;
  return {
    antes: anterior[1],
    fechaAntes: anterior[0],
    pct: Math.round(((precio - anterior[1]) / anterior[1]) * 1000) / 10,
    minimo: serie.every(([, p]) => precio <= p),
  };
}

/** Serie completa de precios de un producto: [[fecha, precio], ...]. */
export const seriePrecios = (id: string): [string, number][] => h[id] ?? [];
