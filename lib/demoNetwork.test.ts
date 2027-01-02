import { companies } from '../data/companies';
import { requestPrice, setNetworkMode } from './demoNetwork';

const tcs = companies[0];

beforeEach(() => {
  jest.useFakeTimers({ now: 0 });
});

test('normal network answers in half a second', async () => {
  setNetworkMode('normal');
  const request = requestPrice(tcs);
  await jest.advanceTimersByTimeAsync(500);
  expect((await request).price).toBe(2506);
});

test('slow 4G takes 10 seconds, and the price keeps the time it was requested', async () => {
  setNetworkMode('slow4G');
  const onAnswer = jest.fn();
  requestPrice(tcs).then(onAnswer);

  await jest.advanceTimersByTimeAsync(9_999);
  expect(onAnswer).not.toHaveBeenCalled();

  await jest.advanceTimersByTimeAsync(1);
  expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ updatedAt: 0 }));
});

test('offline fails at once', async () => {
  setNetworkMode('offline');
  await expect(requestPrice(tcs)).rejects.toThrow('No connection');
});
