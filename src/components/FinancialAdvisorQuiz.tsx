import React, { useState } from 'react';

type Goal = 'ahorro' | 'hipoteca' | 'tarjetas' | 'inversion';

interface Recommendation {
  title: string;
  summary: string;
  calculatorHref: string;
  calculatorLabel: string;
  guideHref: string;
  guideLabel: string;
}

const RECOMMENDATIONS: Record<Goal, Recommendation> = {
  ahorro: {
    title: 'Optimiza tus ahorros en Depósitos a Plazo (CLP o UF)',
    summary:
      'Evalúa si te conviene fijar una tasa nominal a 30-90 días o protegerte de la inflación con un Depósito a Plazo en UF o Fondo Mutuo Money Market.',
    calculatorHref: '/calculadora-depositos-plazo-fondos',
    calculatorLabel: 'Abrir Calculadora de Depósitos y Fondos',
    guideHref: '/guias/depositos-uf-vs-pesos-chile',
    guideLabel: 'Leer guía: Depósitos en UF vs. Pesos',
  },
  hipoteca: {
    title: 'Simula tu dividendo hipotecario en UF antes de cotizar',
    summary:
      'Calcula el pie necesario (10% a 20%), el dividendo mensual en UF y CLP y el costo total en intereses según el plazo.',
    calculatorHref: '/simulador-credito-hipotecario-uf',
    calculatorLabel: 'Abrir Simulador Hipotecario en UF',
    guideHref: '/guias/como-bajar-dividendo-hipotecario-chile',
    guideLabel: 'Leer guía: Cómo bajar tu dividendo',
  },
  tarjetas: {
    title: 'Elimina costos de mantención y comisiones internacionales',
    summary:
      'Compara cuánto ahorras al año usando cuentas digitales y tarjetas sin mantención ni recargo por compras en dólares.',
    calculatorHref: '/comparador-tarjetas-cuentas-chile',
    calculatorLabel: 'Abrir Comparador de Tarjetas y Cuentas',
    guideHref: '/mejores-cuentas-digitales-tarjetas-chile',
    guideLabel: 'Ver comparativa de cuentas digitales',
  },
  inversion: {
    title: 'Aumenta tu pensión y ahorra impuestos con APV',
    summary:
      'Según tu tramo de Impuesto Único en el SII, elige entre Régimen A (bonificación fiscal del 15%) o Régimen B (rebaja de base imponible).',
    calculatorHref: '/calculadora-apv-jubilacion',
    calculatorLabel: 'Abrir Simulador APV Régimen A vs. B',
    guideHref: '/guias/apv-regimen-a-vs-b-chile',
    guideLabel: 'Leer guía: APV Régimen A vs. B',
  },
};

export default function FinancialAdvisorQuiz() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<Goal>('ahorro');
  const [amountRange, setAmountRange] = useState('$1M - $5M CLP');
  const [horizon, setHorizon] = useState('Mediano plazo (6-24 meses)');

  const rec = RECOMMENDATIONS[goal];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="bg-[#0B1528] text-white px-6 py-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
          Diagnóstico FocoFinanciero Chile · Paso {Math.min(step, 3)} de 3
        </span>
        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0284C7] transition-all duration-300"
            style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">1. ¿Cuál es tu objetivo financiero hoy en Chile?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'ahorro' as Goal, label: 'Hacer rendir mis ahorros (DAP CLP / UF)' },
                { id: 'hipoteca' as Goal, label: 'Comprar vivienda o bajar dividendo en UF' },
                { id: 'tarjetas' as Goal, label: 'Evitar mantención y comisiones en USD' },
                { id: 'inversion' as Goal, label: 'Invertir en APV para jubilación / impuestos' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setGoal(opt.id);
                    setStep(2);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#0284C7] text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">2. ¿Qué monto o ingreso mensual manejas?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Menos de $1.000.000 CLP', '$1M - $5M CLP', '$5M - $20M CLP', 'Más de $20.000.000 CLP'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setAmountRange(opt);
                    setStep(3);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#0284C7] text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(1)} className="text-xs font-semibold text-slate-500 cursor-pointer">
              ← Volver
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">3. ¿Cuál es tu horizonte de tiempo?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['Corto plazo (30-180 días)', 'Mediano plazo (6-24 meses)', 'Largo plazo (+5 años)'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setHorizon(opt);
                    setStep(4);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#0284C7] text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(2)} className="text-xs font-semibold text-slate-500 cursor-pointer">
              ← Volver
            </button>
          </div>
        )}

        {step >= 4 && (
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold">
              Perfil: {amountRange} · {horizon}
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B1528]">{rec.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{rec.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={rec.calculatorHref}
                className="px-5 py-3 rounded-xl bg-[#0284C7] hover:bg-sky-700 text-white text-sm font-bold transition-colors"
              >
                {rec.calculatorLabel} →
              </a>
              <a
                href={rec.guideHref}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1528] text-sm font-bold transition-colors"
              >
                {rec.guideLabel}
              </a>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                Reiniciar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
