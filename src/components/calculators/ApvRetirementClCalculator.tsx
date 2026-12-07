import React, { useState, useMemo } from 'react';
import { formatCurrency } from '../../utils/formatters';
import BreakdownBar, { ComparisonBars } from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

export default function ApvRetirementClCalculator() {
  const [monthlyApv, setMonthlyApv] = useState(100000);
  const [years, setYears] = useState(20);
  const [annualReturn, setAnnualReturn] = useState(6.0);
  const [taxBracketPct, setTaxBracketPct] = useState(13.5);

  const result = useMemo(() => {
    const months = years * 12;
    const r = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;

    // Régimen A: Bonificación fiscal del 15% sobre lo ahorrado (tope 6 UTM/año aprox)
    const annualContribution = monthlyApv * 12;
    const annualStateBonus = Math.min(annualContribution * 0.15, 400000);
    const monthlyBonus = annualStateBonus / 12;

    let balanceA = 0;
    let balanceB = 0;
    for (let m = 0; m < months; m++) {
      balanceA = (balanceA + monthlyApv + monthlyBonus) * (1 + r);
      balanceB = (balanceB + monthlyApv) * (1 + r);
    }

    const totalContributed = monthlyApv * months;
    const totalBonusA = monthlyBonus * months;
    const totalTaxSavedB = totalContributed * (taxBracketPct / 100);

    return {
      balanceA,
      balanceB,
      totalContributed,
      totalBonusA,
      totalTaxSavedB,
      recommended: taxBracketPct >= 15 ? 'Régimen B (rebaja tributaria)' : 'Régimen A (bonificación 15%)',
    };
  }, [monthlyApv, years, annualReturn, taxBracketPct]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="apv-mon">Aporte mensual APV (CLP)</label>
            <span className="text-[#0284C7] font-bold">{formatCurrency(monthlyApv)}</span>
          </div>
          <input
            id="apv-mon"
            type="range"
            min={20000}
            max={1500000}
            step={10000}
            value={monthlyApv}
            onChange={(e) => setMonthlyApv(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="apv-yrs" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Años a jubilar
            </label>
            <input
              id="apv-yrs"
              type="number"
              min={1}
              max={45}
              value={years}
              onChange={(e) => setYears(Number(e.target.value) || 20)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="apv-ret" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Rentabilidad real (%)
            </label>
            <input
              id="apv-ret"
              type="number"
              step={0.5}
              value={annualReturn}
              onChange={(e) => setAnnualReturn(Number(e.target.value) || 6)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="apv-tax" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tramo impuesto (%)
            </label>
            <select
              id="apv-tax"
              value={taxBracketPct}
              onChange={(e) => setTaxBracketPct(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
            >
              {[0, 4, 8, 13.5, 23, 30.4, 35].map((t) => (
                <option key={t} value={t}>{t}%</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Fondo acumulado APV Régimen A ({years} años)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.balanceA)}
          </p>
          <p className="text-xs text-sky-300 mt-1 font-semibold">
            Sugerencia referencial por tramo: {result.recommended}
          </p>
        </div>

        <BreakdownBar
          title="Composición Régimen A (Aportes + Bonificación Fiscal + Rentabilidad)"
          segments={[
            { label: 'Tus aportes', value: result.totalContributed, color: '#334155' },
            { label: 'Bonificación 15% Estado', value: result.totalBonusA, color: '#E11D48' },
            { label: 'Rentabilidad', value: Math.max(0, result.balanceA - result.totalContributed - result.totalBonusA), color: '#0284C7' },
          ]}
          formatValue={formatCurrency}
        />

        <ComparisonBars
          title="Beneficio fiscal acumulado estimado"
          items={[
            { label: 'Régimen A: Bonificación directa 15%', value: result.totalBonusA, color: '#0284C7' },
            { label: 'Régimen B: Rebaja impuesto SII', value: result.totalTaxSavedB, color: '#E11D48' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title={`Crecimiento acumulado APV Régimen A a ${years} años`}
          principalLabel="Tus aportes"
          interestLabel="Bonificación + rentabilidad"
          principalColor="#334155"
          interestColor="#0284C7"
          formatValue={formatCurrency}
          data={(() => {
            const r = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
            const annualStateBonus = Math.min(monthlyApv * 12 * 0.15, 400000);
            const monthlyBonus = annualStateBonus / 12;
            let balA = 0;
            const yearly: { year: number; principal: number; interest: number }[] = [];
            for (let y = 1; y <= years; y++) {
              for (let m = 0; m < 12; m++) {
                balA = (balA + monthlyApv + monthlyBonus) * (1 + r);
              }
              const contrib = monthlyApv * 12 * y;
              yearly.push({ year: y, principal: contrib, interest: Math.max(0, balA - contrib) });
            }
            return yearly
              .filter((_, idx, arr) => arr.length <= 10 || idx % Math.ceil(arr.length / 8) === 0 || idx === arr.length - 1)
              .map((row) => ({ label: `Año ${row.year}`, principal: row.principal, interest: row.interest }));
          })()}
        />
      </div>
    </div>
  );
}
