import AsyncStorage from '@react-native-async-storage/async-storage';

export type SavedPrice = {
  price: number;
  changePercent: number;
  isSamplePrice: boolean;
  // When this price was correct, in milliseconds.
  updatedAt: number;
};

const keyFor = (symbol: string) => `price:${symbol}`;

export async function savePrice(symbol: string, price: SavedPrice) {
  await AsyncStorage.setItem(keyFor(symbol), JSON.stringify(price));
}

export async function loadPrice(symbol: string): Promise<SavedPrice | null> {
  const saved = await AsyncStorage.getItem(keyFor(symbol));
  return saved ? JSON.parse(saved) : null;
}
