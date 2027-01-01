import companiesJson from './companies.json';

export type Company = {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  priceDate: string;
  isSamplePrice: boolean;
  resultsOut: boolean;
};

export const companies: Company[] = companiesJson;
