export function formatPrice(price: number) {
  const amount = price.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `₹${amount}`;
}

export function formatChange(changePercent: number) {
  const sign = changePercent > 0 ? '+' : '';
  return `${sign}${changePercent.toFixed(2)}%`;
}

export function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    // A date with no time is read as UTC, so other time zones could show the day before.
    timeZone: 'UTC',
  });
}

export function formatAge(updatedAt: number, now: number) {
  const minutes = Math.floor((now - updatedAt) / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min old`;
  return `${Math.floor(minutes / 60)} hr old`;
}
