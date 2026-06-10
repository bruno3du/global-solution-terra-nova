export function formatNumber(value: number): string {
  return value.toLocaleString('pt-BR');
}

export function formatJobs(value: number): string {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace('.0', '')}k`;
  }
  return formatNumber(value);
}

export function formatCurrencyBillions(value: number): string {
  if (value >= 1_000_000_000) {
    const billions = value / 1_000_000_000;
    return `R$ ${billions.toFixed(1).replace('.', ',')} bilhões`;
  }
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `R$ ${millions.toFixed(0)} milhões`;
  }
  return `R$ ${formatNumber(value)}`;
}

export function formatCurrencyMillions(value: number): string {
  const millions = value / 1_000_000;
  if (millions >= 1000) {
    return formatCurrencyBillions(value);
  }
  return `R$ ${millions.toFixed(0)}M`;
}

export function formatPercent(value: number, showSign = true): string {
  const sign = showSign && value > 0 ? '+' : '';
  return `${sign}${value}%`;
}

export function formatScore(score: number): string {
  return `${score}/100`;
}

export function formatMultiplier(value: number): string {
  return `${value.toFixed(1)}x`;
}
