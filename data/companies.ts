import companiesJson from './companies.json';

export type Company = {
  symbol: string;
  name: string;
  about: string;
  price: number;
  changePercent: number;
  priceDate: string;
  isSamplePrice: boolean;
  resultsOut: boolean;
  whatChanged: string;
  recentPrices: number[];
  keyNumbers: { label: string; value: string }[];
};

export const companies: Company[] = companiesJson;
