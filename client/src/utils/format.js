export const formatCurrency = (value) => `৳${Math.round(value).toLocaleString('en-US')}`;

export const formatNumber = (value) => Math.round(value).toLocaleString('en-US');

export const formatPercent = (value) => `${value.toFixed(2)}%`;

export const formatCompact = (value) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

export const formatShortDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
