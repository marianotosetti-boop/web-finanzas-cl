import React, { useState, useMemo } from 'react';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar, { ComparisonBars } from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

export default function DapFondosClCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [days, setDays] = useState(90);
  const [dapMonthlyRate, setDapMonthlyRate] = useState(0.42);
  const [dapUfAnnualRate, setDapUfAnnualRate] = useState(1.8);
  const [ipcAnnual, setIpcAnnual] = useState(3.8);
  const [fundAnnualRate, setFundAnnualRate] = useState(6.2);

  const result = useMemo(() => {
    const periods30 = days / 30;
    const years = days / 365;

    const dapClpGain = amount * (Math.pow(1 + dapMonthlyRate / 100, periods30) - 1);
    const dapUfEffective = ((1 + dapUfAnnualRate / 100) * (1 + ipcAnnual / 100) - 1) * 100;
    const dapUfGain = amount * (Math.pow(1 + dapUfEffective / 100, years) - 1);
    const fundGain = amount * (Math.pow(1 + fundAnnualRate / 100, years) - 1);

    const bestGain = Math.max(dapClpGain, dapUfGain, fundGain);
    const winner =
      bestGain === dapUfGain
        ? 'DAP en UF'
        : bestGain === fundGain
          ? 'Fondo Mutuo'
          : 'DAP en Pesos';

    return {
      dapClpGain,
      dapUfGain,
      dapUfEffective,
      fundGain,
      bestGain,
      winner,
    };
  }, [amount, days, dapMonthlyRate, dapUfAnnualRate, ipcAnnual, fundAnnualRate]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="dap-amt">Monto a invertir (CLP)</label>
            <span className="text-[#0284C7] font-bold">{formatCurrency(amount)}</span>
          </div>
          <input
            id="dap-amt"
            type="range"
            min={100000}
            max={100000000}
            step={500000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-700 mb-2">Plazo de inversión</span>
          <div className="grid grid-cols-4 gap-2">
            {[30, 90, 180, 365].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  days === d
                    ? 'bg-[#0284C7] text-white border-[#0284C7]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {d} días
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dap-clp" className="block text-xs font-semibold text-slate-700 mb-1.5">
              DAP Pesos (% mensual 30d)
            </label>
            <input
              id="dap-clp"
              type="number"
              step={0.02}
              value={dapMonthlyRate}
              onChange={(e) => setDapMonthlyRate(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="fund-rate" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Fondo Mutuo / Cuenta (% anual)
            </label>
            <input
              id="fund-rate"
              type="number"
              step={0.1}
              value={fundAnnualRate}
              onChange={(e) => setFundAnnualRate(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="dap-uf" className="block text-xs font-semibold text-slate-700 mb-1.5">
              DAP en UF (% anual sobre UF)
            </label>
            <input
              id="dap-uf"
              type="number"
              step={0.1}
              value={dapUfAnnualRate}
              onChange={(e) => setDapUfAnnualRate(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="ipc-est" className="block text-xs font-semibold text-slate-700 mb-1.5">
              IPC anual estimado (%)
            </label>
            <input
              id="ipc-est"
              type="number"
              step={0.1}
              value={ipcAnnual}
              onChange={(e) => setIpcAnnual(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Mayor ganancia estimada ({result.winner})
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.bestGain)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Proyección a {days} días sobre {formatCurrency(amount)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <span className="text-slate-400 block">DAP Pesos</span>
            <strong className="text-sm font-bold text-white tabular-nums">{formatCurrency(result.dapClpGain)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <span className="text-slate-400 block">DAP UF ({formatPercent(result.dapUfEffective)})</span>
            <strong className="text-sm font-bold text-sky-300 tabular-nums">{formatCurrency(result.dapUfGain)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <span className="text-slate-400 block">Fondo Mutuo</span>
            <strong className="text-sm font-bold text-rose-300 tabular-nums">{formatCurrency(result.fundGain)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Capital vs. Ganancia (mejor alternativa)"
          segments={[
            { label: 'Capital inicial', value: amount, color: '#334155' },
            { label: 'Ganancia estimada', value: result.bestGain, color: '#0284C7' },
          ]}
          formatValue={formatCurrency}
        />

        <ComparisonBars
          title="Ganancia comparada por instrumento"
          items={[
            { label: 'DAP en Pesos', value: result.dapClpGain, color: '#38BDF8' },
            { label: 'DAP en UF + IPC', value: result.dapUfGain, color: '#0284C7' },
            { label: 'Fondo Mutuo / Cuenta', value: result.fundGain, color: '#E11D48' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title={`Proyección hasta ${days} días (${result.winner})`}
          principalLabel="Capital inicial"
          interestLabel="Ganancia acumulada"
          principalColor="#334155"
          interestColor="#0284C7"
          formatValue={formatCurrency}
          data={[1, 2, 3, 4, 5, 6].map((step) => {
            const d = Math.max(1, Math.round((days * step) / 6));
            const yr = d / 365;
            const p30 = d / 30;
            const gain =
              result.winner === 'DAP en UF'
                ? amount * (Math.pow(1 + result.dapUfEffective / 100, yr) - 1)
                : result.winner === 'Fondo Mutuo'
                  ? amount * (Math.pow(1 + fundAnnualRate / 100, yr) - 1)
                  : amount * (Math.pow(1 + dapMonthlyRate / 100, p30) - 1);
            return {
              label: `${d} d`,
              principal: amount,
              interest: Math.max(0, gain),
            };
          })}
        />
      </div>
    </div>
  );
}
