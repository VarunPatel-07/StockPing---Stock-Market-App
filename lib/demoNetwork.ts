import type { Company } from '../data/companies';
import type { SavedPrice } from './priceCache';

export type NetworkMode = 'normal' | 'slow4G' | 'offline';

const DELAY = { normal: 500, slow4G: 10_000 };

let networkMode: NetworkMode = 'normal';

export function getNetworkMode() {
  return networkMode;
}

export function setNetworkMode(mode: NetworkMode) {
  networkMode = mode;
}

export async function requestPrice(company: Company): Promise<SavedPrice> {
  if (networkMode === 'offline') throw new Error('No connection');

  const delay = DELAY[networkMode];
  // The price is as old as the request, even if the answer arrives much later.
  const updatedAt = Date.now();
  await new Promise((resolve) => setTimeout(resolve, delay));

  return {
    price: company.price,
    changePercent: company.changePercent,
    isSamplePrice: company.isSamplePrice,
    updatedAt,
  };
}
