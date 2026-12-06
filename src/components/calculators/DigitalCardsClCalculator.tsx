import React, { useState, useMemo } from 'react';
import { formatCurrency } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';

export default function DigitalCardsClCalculator() {
  const [monthlyClpSpend, setMonthlyClpSpend] = useState(600000);
  const [monthlyUsdSpendClp, setMonthlyUsdSpendClp] = useState(200000);
  const [intlFeePct, setIntlFeePct] = useState(2.5);
  const [monthlyMaintClp, setMonthlyMaintClp] = useState(7500);

  const result = useMemo(() => {
    const annualMaintSaved = monthlyMaintClp * 12;
    const annualIntlFeeSaved = monthlyUsdSpendClp * 12 * (intlFeePct / 100);
    const totalAnnualSaved = annualMaintSaved + annualIntlFeeSaved;

    return {
      annualMaintSaved,
      annualIntlFeeSaved,
      totalAnnualSaved,
      annualTotalSpend: (monthlyClpSpend + monthlyUsdSpendClp) * 12,
    };
  }, [monthlyClpSpend, monthlyUsdSpendClp, intlFeePct, monthlyMaintClp]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cl-spend">Gasto mensual nacional (CLP)</label>
            <span className="text-[#0284C7] font-bold">{formatCurrency(monthlyClpSpend)}</span>
          </div>
          <input
            id="cl-spend"
            type="range"
            min={100000}
            max={4000000}
            step={50000}
            value={monthlyClpSpend}
            onChange={(e) => setMonthlyClpSpend(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="intl-spend">Compras mensuales en USD / exterior (CLP)</label>
            <span className="text-[#E11D48] font-bold">{formatCurrency(monthlyUsdSpendClp)}</span>
          </div>
          <input
            id="intl-spend"
            type="range"
            min={0}
            max={2000000}
            step={25000}
            value={monthlyUsdSpendClp}
            onChange={(e) => setMonthlyUsdSpendClp(Number(e.target.value))}
            className="w-full accent-[#E11D48]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="intl-fee" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Comisión internacional evitada (%)
            </label>
            <input
              id="intl-fee"
              type="number"
              step={0.1}
              value={intlFeePct}
              onChange={(e) => setIntlFeePct(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="maint-clp" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Mantención mensual evitada (CLP)
            </label>
            <input
              id="maint-clp"
              type="number"
              step={500}
              value={monthlyMaintClp}
              onChange={(e) => setMonthlyMaintClp(Number(e.target.value) || 0)}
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
            Ahorro anual con cuenta digital $0 comisiones
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.totalAnnualSaved)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Ahorro mantención anual</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatCurrency(result.annualMaintSaved)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Ahorro compras en USD</span>
            <strong className="text-lg font-bold text-rose-300 tabular-nums">{formatCurrency(result.annualIntlFeeSaved)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Composición de tu ahorro anual"
          segments={[
            { label: 'Mantención $0', value: result.annualMaintSaved, color: '#0284C7' },
            { label: 'Comisión internacional $0', value: result.annualIntlFeeSaved, color: '#E11D48' },
          ]}
          formatValue={formatCurrency}
        />
      </div>
    </div>
  );
}
