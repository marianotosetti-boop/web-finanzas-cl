export const countryCode = 'CL' as const;
export const countryName = 'Chile' as const;
export const locale = 'es-CL' as const;
export const currency = 'CLP' as const;
export const currencySymbol = '$' as const;
export const brandName = 'FocoFinanciero' as const;
export const domain = 'https://focofinancierocl.com' as const;
export const contactEmail = 'contacto@focofinancierocl.com' as const;
export const legalEntity = 'FocoFinanciero Chile' as const;
export const adsenseClientId: string = '';
export const rateAlertWebhookUrl: string = 'https://script.google.com/macros/s/AKfycbzVPPsghxsoTQ1kbz2pmGL2tpfuPvTUgbCwnXcE3yJ-qRqTXrOYSWpjkWzaC9m-tqlaxQ/exec';
export const adsEnabled = true;
export const affiliatesSheetCsvUrl: string = '';
export const regulatoryDisclaimer =
  'Las simulaciones son referenciales con fines educativos y no constituyen asesoría financiera, tributaria ni previsional. Verifica tasas, valor de la UF y condiciones vigentes con entidades fiscalizadas por la CMF.';
export const affiliateDisclosure =
  'Aviso de transparencia comercial: Algunos enlaces incluidos en las comparativas son enlaces de afiliados. Si contratas un producto a través de ellos, podríamos recibir una comisión sin costo adicional para ti.';

export const siteConfig = {
  brandName,
  countryName,
  countryCode,
  domain,
  siteUrl: domain,
  locale,
  currency,
  currencySymbol,
  defaultUfValue: 38500,
  contactEmail,
  defaultTitle: 'FocoFinanciero Chile | Calculadoras Financieras en CLP y UF',
  defaultDescription:
    'Simuladores gratuitos para Chile: Crédito Hipotecario en UF, Depósitos a Plazo, Sueldo Líquido y Finiquito, Crédito de Consumo CAE, APV y Tarjetas.',
  legalEntity,
  disclaimerShort: regulatoryDisclaimer,
  regulatoryDisclaimer,
  affiliateDisclosure,
  adsenseClientId,
  rateAlertWebhookUrl,
  adsEnabled,
  affiliatesSheetCsvUrl,
};
