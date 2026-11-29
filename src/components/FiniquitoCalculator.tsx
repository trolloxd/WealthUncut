import { useMemo } from 'react';
import { DEVENGOS, PAGAS, calcularFiniquito, esFecha, type Devengo, type TipoPagas } from '../lib/calculos/finiquito.ts';
import { Campo, CampoNumero, NotaCalculo, PanelResultados, Resumen, useEstadoUrl, formatEuros2 } from './CalculatorUI';

export default function FiniquitoCalculator() {
  const [salarioAnual, setSalario] = useEstadoUrl<number>('sal', 24000, { max: 1000000 });
  const [pagas, setPagas] = useEstadoUrl<string>('pagas', 'dos_extras', { validar: (v) => v in PAGAS });
  const [devengo, setDevengo] = useEstadoUrl<string>('dev', 'anual', { validar: (v) => v in DEVENGOS });
  const [inicio, setInicio] = useEstadoUrl<string>('ini', '2022-03-01', { validar: esFecha });
  const [fin, setFin] = useEstadoUrl<string>('fin', '2026-12-15', { validar: esFecha });
  const [diasMes, setDiasMes] = useEstadoUrl<number>('dm', 15, { max: 30 });
  const [vacAnuales, setVacAnuales] = useEstadoUrl<number>('va', 30, { max: 365 });
  const [vacCogidas, setVacCogidas] = useEstadoUrl<number>('vc', 20, { max: 365 });

  const r = useMemo(
    () =>
      calcularFiniquito({
        salarioAnual,
        pagas: pagas as TipoPagas,
        devengo: devengo as Devengo,
        inicio,
        fin,
        diasMes,
        vacacionesAnuales: vacAnuales,
        vacacionesDisfrutadas: vacCogidas,
      }),
    [salarioAnual, pagas, devengo, inicio, fin, diasMes, vacAnuales, vacCogidas]
  );
  const n1 = (v: number) => v.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <div className="card not-prose grid gap-6 p-6 md:grid-cols-2">
      <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
        <CampoNumero label="Salario bruto anual (€)" value={salarioAnual} onChange={setSalario} step={500} max={1000000} ayuda="Todo lo salarial del año, incluidas las pagas extra." />
        <Campo label="Cómo cobras las pagas extra">
          <select value={pagas} onChange={(e) => setPagas(e.target.value)} className="campo-input">
            {Object.entries(PAGAS).map(([id, t]) => (
              <option key={id} value={id}>{t.etiqueta}</option>
            ))}
          </select>
        </Campo>
        {pagas === 'dos_extras' && (
          <Campo label="Periodo en que se devengan las pagas extra">
            <select value={devengo} onChange={(e) => setDevengo(e.target.value)} className="campo-input">
              {Object.entries(DEVENGOS).map(([id, t]) => (
                <option key={id} value={id}>{t}</option>
              ))}
            </select>
          </Campo>
        )}
        <Campo label="Fecha de alta en la empresa">
          <input type="date" value={inicio} onChange={(e) => esFecha(e.target.value) && setInicio(e.target.value)} className="campo-input" />
        </Campo>
        <Campo label="Último día de trabajo">
          <input type="date" value={fin} onChange={(e) => esFecha(e.target.value) && setFin(e.target.value)} className="campo-input" />
        </Campo>
        <CampoNumero label="Días trabajados del último mes sin cobrar" value={diasMes} onChange={setDiasMes} max={30} ayuda="Con mes de 30 días. Si trabajaste el mes entero y no está pagado, pon 30." />
        <CampoNumero label="Días de vacaciones al año" value={vacAnuales} onChange={setVacAnuales} max={365} ayuda="30 naturales es el mínimo legal. Tu convenio puede mejorarlo." />
        <CampoNumero label="Días de vacaciones ya disfrutados este año" value={vacCogidas} onChange={setVacCogidas} max={365} />
      </form>

      <PanelResultados>
        <Resumen etiqueta="Días trabajados del mes" valor={formatEuros2(r.diasTrabajados)} />
        <Resumen etiqueta={`Vacaciones no disfrutadas (${n1(r.vacacionesPendientes)} días)`} valor={formatEuros2(r.vacaciones)} />
        <Resumen etiqueta="Parte proporcional de pagas extra" valor={formatEuros2(r.pagasExtra)} />
        <hr className="my-1 border-border" />
        <Resumen etiqueta="Finiquito bruto estimado" valor={formatEuros2(r.total)} destacado />
        <p className="text-xs text-ink-faint">
          Valor del día: {formatEuros2(r.diaSalario)} (paga mensual de {formatEuros2(r.pagaMensual)} entre 30). Vacaciones devengadas este año: {n1(r.vacacionesDevengadas)} días.
        </p>
        <NotaCalculo>
          Cantidad bruta: el finiquito lleva retención de IRPF y cotización a la Seguridad Social como una nómina. No incluye la indemnización por despido, que se calcula aparte, ni
          complementos, horas extra o comisiones pendientes. Si tu convenio fija otros periodos de devengo o otro valor del día de vacaciones, el resultado cambia.
        </NotaCalculo>
      </PanelResultados>
    </div>
  );
}
