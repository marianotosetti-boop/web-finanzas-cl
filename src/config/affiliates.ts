import type { AffiliateOffer } from '../types/affiliates';

export const affiliateOffers: AffiliateOffer[] = [
  {
    id: 'dap-chile-proximamente',
    nombre: 'Depósitos a Plazo y Cuentas Digitales Chile',
    categoria: 'ahorro',
    tasaOBeneficio: 'Comparativa DAP en CLP y UF',
    requisitoClave: 'Entidades fiscalizadas por la CMF',
    etiqueta: 'Próximamente',
    urlDestino: '#',
    activo: false,
    estado: 'proximamente',
    notas: 'Acuerdos comerciales en evaluación para Chile',
  },
  {
    id: 'hipoteca-chile-proximamente',
    nombre: 'Mutuarias y Bancos Hipotecarios en UF',
    categoria: 'hipoteca',
    tasaOBeneficio: 'Simulación de tasas en UF',
    requisitoClave: 'Pie desde 10% - 20%',
    etiqueta: 'Próximamente',
    urlDestino: '#',
    activo: false,
    estado: 'proximamente',
  },
  {
    id: 'tarjetas-chile-proximamente',
    nombre: 'Tarjetas y Cuentas Digitales sin Comisión',
    categoria: 'tarjetas',
    tasaOBeneficio: '$0 comisión internacional',
    requisitoClave: 'Apertura 100% digital en Chile',
    etiqueta: 'Próximamente',
    urlDestino: '#',
    activo: false,
    estado: 'proximamente',
  },
  {
    id: 'inversion-apv-proximamente',
    nombre: 'Plataformas de APV y Fondos Mutuos',
    categoria: 'inversion',
    tasaOBeneficio: 'Régimen A (15% bonificación) y Régimen B',
    requisitoClave: 'Supervisado por CMF / SuperPensiones',
    etiqueta: 'Próximamente',
    urlDestino: '#',
    activo: false,
    estado: 'proximamente',
  },
];

export const affiliatesSheetCsvUrl = '';
