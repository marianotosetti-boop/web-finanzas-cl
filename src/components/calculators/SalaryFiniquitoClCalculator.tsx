import React, { useState, useMemo } from 'react';
import { formatCurrency } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';

export default function SalaryFiniquitoClCalculator() {
  const [tab, setTab] = useState<'sueldo' | 'finiquito'>('sueldo');
  const [grossSalary, setGrossSalary] = useState(1500000);
  const [afpPct, setAfpPct] = useState(11.44);
  const [healthPct, setHealthPct] = useState(7.0);
  const [yearsWorked, setYearsWorked] = useState(4);
  const [pendingVacationDays, setPendingVacationDays] = useState(12);

  const result = useMemo(() => {
    const afp = grossSalary * (afpPct / 100);
    const health = grossSalary * (healthPct / 100);
    const afc = grossSalary * 0.006; // Seguro de cesantía contrato indefinido 0.6%
    const taxableBase = Math.max(0, grossSalary - afp - health - afc);
    // Impuesto Único de Segunda Categoría aproximado (tramo exento ref ~$900.000)
    const impuestoUnico = taxableBase > 900000 ? (taxableBase - 900000) * 0.04 : 0;
    const totalDeductions = afp + health + afc + impuestoUnico;
    const netSalary = Math.max(0, grossSalary - totalDeductions);

    // Finiquito: Indemnización años de servicio (tope 11 años) + mes aviso + vacaciones proporcionales
    const cappedYears = Math.min(11, yearsWorked);
    const indemnizacion = grossSalary * cappedYears;
    const mesAviso = grossSalary;
    const vacaciones = (grossSalary / 30) * pendingVacationDays;
    const totalFiniquito = indemnizacion + mesAviso + vacaciones;

    return {
      afp,
      health,
      afc,
      impuestoUnico,
      totalDeductions,
      netSalary,
      indemnizacion,
      mesAviso,
      vacaciones,
      totalFiniquito,
    };
  }, [grossSalary, afpPct, healthPct, yearsWorked, pendingVacationDays]);

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('sueldo')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            tab === 'sueldo' ? 'bg-[#0284C7] text-white' : 'text-slate-700'
          }`}
        >
          Sueldo Líquido Mensual
        </button>
        <button
          type="button"
          onClick={() => setTab('finiquito')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
            tab === 'finiquito' ? 'bg-[#0284C7] text-white' : 'text-slate-700'
          }`}
        >
          Finiquito Laboral (Tope 11 años)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
              <label htmlFor="cl-gross">Sueldo bruto imponible (CLP)</label>
              <span className="text-[#0284C7] font-bold">{formatCurrency(grossSalary)}</span>
            </div>
            <input
              id="cl-gross"
              type="range"
              min={500000}
              max={8000000}
              step={50000}
              value={grossSalary}
              onChange={(e) => setGrossSalary(Number(e.target.value))}
              className="w-full accent-[#0284C7]"
            />
          </div>

          {tab === 'sueldo' ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="afp-pct" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Cotización AFP (%)
                </label>
                <input
                  id="afp-pct"
                  type="number"
                  step={0.01}
                  value={afpPct}
                  onChange={(e) => setAfpPct(Number(e.target.value) || 11.44)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="health-pct" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Salud Fonasa/Isapre (%)
                </label>
                <input
                  id="health-pct"
                  type="number"
                  step={0.1}
                  value={healthPct}
                  onChange={(e) => setHealthPct(Number(e.target.value) || 7.0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="yrs-work" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Años de servicio (tope 11)
                </label>
                <input
                  id="yrs-work"
                  type="number"
                  min={0}
                  max={25}
                  value={yearsWorked}
                  onChange={(e) => setYearsWorked(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="vac-days" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Días vacaciones pendientes
                </label>
                <input
                  id="vac-days"
                  type="number"
                  min={0}
                  max={60}
                  value={pendingVacationDays}
                  onChange={(e) => setPendingVacationDays(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>
            </div>
          )}
        </div>

        <div
          data-result-panel="true"
          className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
        >
          {tab === 'sueldo' ? (
            <>
              <div className="border-b border-white/10 pb-5">
                <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Sueldo líquido estimado en Chile
                </p>
                <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
                  {formatCurrency(result.netSalary)}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Descuentos legales totales: {formatCurrency(result.totalDeductions)}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <span className="text-slate-400 block">AFP ({afpPct}%)</span>
                  <strong className="text-sm font-bold text-white">{formatCurrency(result.afp)}</strong>
                </div>
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <span className="text-slate-400 block">Salud ({healthPct}%)</span>
                  <strong className="text-sm font-bold text-white">{formatCurrency(result.health)}</strong>
                </div>
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <span className="text-slate-400 block">AFC (0,6%) + Imp.</span>
                  <strong className="text-sm font-bold text-rose-300">{formatCurrency(result.afc + result.impuestoUnico)}</strong>
                </div>
              </div>
              <BreakdownBar
                title="Distribución del sueldo bruto"
                segments={[
                  { label: 'Sueldo líquido', value: result.netSalary, color: '#0284C7' },
                  { label: 'AFP + Salud + AFC', value: result.afp + result.health + result.afc, color: '#E11D48' },
                  { label: 'Impuesto Único est.', value: result.impuestoUnico, color: '#64748B' },
                ]}
                formatValue={formatCurrency}
              />
            </>
          ) : (
            <>
              <div className="border-b border-white/10 pb-5">
                <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Finiquito total estimado (despido Art. 161)
                </p>
                <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
                  {formatCurrency(result.totalFiniquito)}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Incluye tope legal de 11 años de indemnización + mes de aviso
                </p>
              </div>
              <BreakdownBar
                title="Composición del finiquito"
                segments={[
                  { label: 'Años de servicio', value: result.indemnizacion, color: '#0284C7' },
                  { label: 'Mes de aviso', value: result.mesAviso, color: '#38BDF8' },
                  { label: 'Vacaciones prop.', value: result.vacaciones, color: '#E11D48' },
                ]}
                formatValue={formatCurrency}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
