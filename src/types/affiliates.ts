export type AffiliateCategory = 'ahorro' | 'hipoteca' | 'tarjetas' | 'inversion';

export interface AffiliateOffer {
  id: string;
  nombre: string;
  categoria: AffiliateCategory;
  tasaOBeneficio: string;
  requisitoClave: string;
  etiqueta: string;
  urlDestino: string;
  activo: boolean;
  estado: 'activo' | 'proximamente';
  notas?: string;
}
