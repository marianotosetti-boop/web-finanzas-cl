import React, { useState, useMemo } from 'react';
import { formatCurrency, formatUF, formatPercent } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

export default function MortgageUfClCalculator() {
  const [propertyUf, setPropertyUf] = useState(4000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [years, setYears] = useState(25);
  const [annualRate, setAnnualRate] = useState(4.6);
  const [ufValue, setUfValue] = useState(38500);

  const result = useMemo(() => {
    const downUf = propertyUf * (downPaymentPct / 100);
    const loanUf = Math.max(0, propertyUf - downUf);
    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;

    const dividendUf =
      monthlyRate > 0
        ? (loanUf * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : loanUf / months;

    const totalPaidUf = dividendUf * months;
    const totalInterestUf = Math.max(0, totalPaidUf - loanUf);

    const dividendClp = dividendUf * ufValue;
    const loanClp = loanUf * ufValue;
    const totalInterestClp = totalInterestUf * ufValue;

    return {
      downUf,
      loanUf,
      dividendUf,
      totalPaidUf,
      totalInterestUf,
      dividendClp,
      loanClp,
      totalInterestClp,
    };
  }, [propertyUf, downPaymentPct, years, annualRate, ufValue]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="prop-uf">Valor de la propiedad (UF)</label>
            <span className="text-[#0284C7] font-bold">{formatUF(propertyUf)}</span>
          </div>
          <input
            id="prop-uf"
            type="range"
            min={1000}
            max={15000}
            step={100}
            value={propertyUf}
            onChange={(e) => setPropertyUf(Number(e.target.value))}
            className="w-full accent-[#0284C7]"
          />
          <span className="text-xs text-slate-400 block mt-1">
            Equivale aprox. a {formatCurrency(propertyUf * ufValue)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="pie-pct" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Pie (%) · {formatUF(result.downUf)}
            </label>
            <input
              id="pie-pct"
              type="number"
              min={10}
              max={70}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value) || 20)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="uf-val" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Valor UF hoy (CLP)
            </label>
            <input
              id="uf-val"
              type="number"
              min={30000}
              max={60000}
              step={100}
              value={ufValue}
              onChange={(e) => setUfValue(Number(e.target.value) || 38500)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="hip-years" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Plazo (años)
            </label>
            <select
              id="hip-years"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
            >
              {[10, 15, 20, 25, 30].map((y) => (
                <option key={y} value={y}>{y} años</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hip-rate" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tasa anual en UF (%)
            </label>
            <input
              id="hip-rate"
              type="number"
              step={0.1}
              min={1}
              max={12}
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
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
            Dividendo mensual estimado (sin seguros)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.dividendClp)}
          </p>
          <p className="text-sm font-bold text-sky-300 mt-1">
            {formatUF(result.dividendUf)} / mes · Tasa {formatPercent(annualRate)} en UF
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Monto financiado</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatUF(result.loanUf)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">{formatCurrency(result.loanClp)}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Intereses totales</span>
            <strong className="text-lg font-bold text-rose-400 tabular-nums">{formatUF(result.totalInterestUf)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">{formatCurrency(result.totalInterestClp)}</span>
          </div>
        </div>

        <BreakdownBar
          title="Capital vs. Intereses totales (en CLP de hoy)"
          segments={[
            { label: 'Capital prestado', value: result.loanClp, color: '#0284C7' },
            { label: 'Intereses totales', value: result.totalInterestClp, color: '#E11D48' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title="Evolución anual del saldo insoluto e intereses (en CLP de hoy)"
          principalLabel="Saldo pendiente"
          interestLabel="Interés anual"
          principalColor="#0284C7"
          interestColor="#E11D48"
          formatValue={formatCurrency}
          data={(() => {
            const monthlyRate = annualRate / 100 / 12;
            let balUf = result.loanUf;
            const yearly: { year: number; principal: number; interest: number }[] = [];
            for (let y = 1; y <= years; y++) {
              let yrIntUf = 0;
              for (let m = 0; m < 12; m++) {
                const i = balUf * monthlyRate;
                yrIntUf += i;
                balUf = Math.max(0, balUf - Math.max(0, result.dividendUf - i));
              }
              yearly.push({ year: y, principal: balUf * ufValue, interest: yrIntUf * ufValue });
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
