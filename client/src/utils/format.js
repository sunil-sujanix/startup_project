export const fmtPct = (n) => `${Number(n).toFixed(2)}%`
export const fmtUSD = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
