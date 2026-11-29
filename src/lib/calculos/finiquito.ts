// Finiquito: liquidación de las cantidades adeudadas al terminar la relación laboral (Estatuto de los Trabajadores,
// art. 49.2, BOE-A-2015-11430). Se compone de tres partidas: los días trabajados del último mes sin cobrar, las
// vacaciones devengadas y no disfrutadas (art. 38) y la parte proporcional de las pagas extra (art. 31).
// Mismo método que la guía /blog/finiquito-como-se-calcula/: el día de salario y el de vacaciones valen la paga mensual
// entre 30, las vacaciones se devengan por días naturales del año de la baja y cada paga extra se devenga por días
// naturales dentro de su periodo (por defecto el año natural; el convenio puede fijar otro, por ejemplo semestral).

export const PAGAS = {
  prorrateadas: { etiqueta: 'Pagas extra prorrateadas en la nómina (12 pagas)', pagas: 12 },
  dos_extras: { etiqueta: 'Dos pagas extra, junio y diciembre (14 pagas)', pagas: 14 },
} as const;
export type TipoPagas = keyof typeof PAGAS;
export const DEVENGOS = {
  anual: 'Todo el año natural (de enero a diciembre)',
  semestral: 'Por semestres (junio de enero a junio, diciembre de julio a diciembre)',
} as const;
export type Devengo = keyof typeof DEVENGOS;

const DIA = 86400000;
const utc = (iso: string) => new Date(iso + 'T00:00:00Z');
/** Días naturales entre dos fechas ISO, ambas incluidas (0 si el orden está invertido). */
export function diasEntre(desde: string, hasta: string): number {
  const n = Math.round((utc(hasta).getTime() - utc(desde).getTime()) / DIA) + 1;
  return n > 0 ? n : 0;
}
const mayor = (a: string, b: string) => (a > b ? a : b);

/** Fecha ISO válida (AAAA-MM-DD). */
export const esFecha = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime());

export function calcularFiniquito(p: {
  salarioAnual: number;
  pagas: TipoPagas;
  devengo: Devengo;
  inicio: string;
  fin: string;
  diasMes: number;
  vacacionesAnuales: number;
  vacacionesDisfrutadas: number;
}) {
  const nPagas = PAGAS[p.pagas].pagas;
  const pagaMensual = p.salarioAnual / nPagas;
  const diaSalario = pagaMensual / 30;
  const diaVacaciones = diaSalario;

  // 1. Días trabajados del último mes (el mes comercial tiene 30 días).
  const diasMes = Math.max(0, Math.min(p.diasMes, 30));
  const diasTrabajados = diaSalario * diasMes;

  // 2. Vacaciones: se devengan por días naturales del año de la baja (o desde el alta si empezó ese año).
  const anio = p.fin.slice(0, 4);
  const inicioAnio = mayor(p.inicio, `${anio}-01-01`);
  const diasAnio = diasEntre(inicioAnio, p.fin);
  const diasEnElAnio = diasEntre(`${anio}-01-01`, `${anio}-12-31`);
  const vacacionesDevengadas = (p.vacacionesAnuales * diasAnio) / diasEnElAnio;
  const vacacionesPendientes = Math.max(0, vacacionesDevengadas - p.vacacionesDisfrutadas);
  const vacaciones = diaVacaciones * vacacionesPendientes;

  // 3. Pagas extra (solo si no van prorrateadas): dos pagas, cada una por los días ya devengados de su periodo.
  let pagasExtra = 0;
  let fraccionPaga = 0;
  if (p.pagas === 'dos_extras') {
    if (p.devengo === 'anual') {
      fraccionPaga = diasAnio / diasEnElAnio;
      pagasExtra = 2 * pagaMensual * fraccionPaga;
    } else {
      const periodos: [string, string][] = [
        [`${anio}-01-01`, `${anio}-06-30`],
        [`${anio}-07-01`, `${anio}-12-31`],
      ];
      for (const [d, h] of periodos) {
        if (p.fin >= d && p.fin < h) {
          fraccionPaga = diasEntre(mayor(p.inicio, d), p.fin) / diasEntre(d, h);
          pagasExtra = pagaMensual * fraccionPaga;
        }
      }
    }
  }

  const total = diasTrabajados + vacaciones + pagasExtra;
  return { pagaMensual, diaSalario, diaVacaciones, diasTrabajados, vacacionesDevengadas, vacacionesPendientes, vacaciones, fraccionPaga, pagasExtra, total };
}
