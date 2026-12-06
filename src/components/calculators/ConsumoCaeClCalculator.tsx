import React, { useState, useMemo } from 'react';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';

export default function ConsumoCaeClCalculator() {
  const [amount, setAmount] = useState(4000000);
  const [months, setMonths] = useState(24);
  const [monthlyRate, setMonthlyRate] = useState(1.65);
  const [expensesPct, setExpensesPct] = useState(1.8);

  const result = useMemo(() => {
    const principalWithExpenses = amount * (1 + expensesPct / 100);
    const r = monthlyRate / 100;
    const monthlyPayment =
      r > 0
        ? (principalWithExpenses * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
        : principalWithExpenses / months;
    const totalCost = monthlyPayment * months;
    const totalInterestAndFees = Math.max(0, totalCost - amount);

    // CAE aproximada anualizada incluyendo gastos operacionales
    const approxMonthlyIrr = r + (expensesPct / 100) / months;
    const cae = approxMonthlyIrr * 12 * 100;

    return {
      monthlyPayment,
      totalCost,
      totalInterestAndFees,
      cae,
    };
  }, [amount, months, monthlyRate, expensesPct]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cons-amt">Monto solicitado (CLP)</label>
            <span className="text-[#0284C7] font-bold">{formatCurrency(amount)}</span>
          </div>
          <input
            id="cons-amt"
            type="range"
            min={500000}
            max={30000000}
            step={250000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="cons-m" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Cuotas (meses)
            </label>
            <select
              id="cons-m"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
            >
              {[12, 24, 36, 48, 60].map((m) => (
                <option key={m} value={m}>{m} cuotas</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cons-r" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tasa mensual (%)
            </label>
            <input
              id="cons-r"
              type="number"
              step={0.05}
              value={monthlyRate}
              onChange={(e) => setMonthlyRate(Number(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="cons-exp" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Seguros/Gastos (%)
            </label>
            <input
              id="cons-exp"
              type="number"
              step={0.1}
              value={expensesPct}
              onChange={(e) => setExpensesPct(Number(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Cuota mensual estimada
            </p>
            <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
              {formatCurrency(result.monthlyPayment)}
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-extrabold">
            CAE est.: {formatPercent(result.cae)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Costo Total del Crédito (CTC)</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatCurrency(result.totalCost)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Intereses + gastos totales</span>
            <strong className="text-lg font-bold text-rose-400 tabular-nums">{formatCurrency(result.totalInterestAndFees)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Desglose del Costo Total del Crédito"
          segments={[
            { label: 'Capital recibido', value: amount, color: '#0284C7' },
            { label: 'Intereses y gastos', value: result.totalInterestAndFees, color: '#E11D48' },
          ]}
          formatValue={formatCurrency}
        />
      </div>
    </div>
  );
}
