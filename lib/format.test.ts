import { formatChange, formatDate, formatPrice } from './format';

test('price has a rupee sign and two decimals', () => {
  expect(formatPrice(2506)).toBe('₹2,506.00');
});

test('large price uses Indian commas', () => {
  expect(formatPrice(125000.5)).toBe('₹1,25,000.50');
});

test('a rise has a plus sign', () => {
  expect(formatChange(1.25)).toBe('+1.25%');
});

test('a fall has a minus sign', () => {
  expect(formatChange(-0.51)).toBe('-0.51%');
});

test('no change has no sign', () => {
  expect(formatChange(0)).toBe('0.00%');
});

test('date is short and readable', () => {
  expect(formatDate('2027-01-01')).toBe('1 Jan 2027');
});
