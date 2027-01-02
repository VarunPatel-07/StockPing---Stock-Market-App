import { loadPrice, savePrice } from './priceCache';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const price = { price: 2510, changePercent: -0.35, isSamplePrice: true, updatedAt: 1000 };

test('a company with no saved price returns null', async () => {
  expect(await loadPrice('INFY')).toBeNull();
});

test('a saved price comes back the same', async () => {
  await savePrice('TCS', price);
  expect(await loadPrice('TCS')).toEqual(price);
});

test('each company has its own saved price', async () => {
  await savePrice('TCS', price);
  await savePrice('ITC', { ...price, price: 420 });
  expect((await loadPrice('TCS'))?.price).toBe(2510);
});
