// Упрощённый расчёт доходности к погашению (YTM)
// Итерационный метод Ньютона для облигации с купонами

interface YtmInput {
  price: number;         // текущая цена (грязная)
  nominal: number;       // номинал
  coupons: { date: string; amount: number }[];
  maturity: string;      // дата погашения
}

export const calcYTM = ({ price, nominal, coupons, maturity }: YtmInput): number => {
  const today = new Date();
  const maturityDate = new Date(maturity);
  const yearsToMaturity = (maturityDate.getTime() - today.getTime()) / (365.25 * 24 * 3600 * 1000);
  if (yearsToMaturity <= 0) return 0;

  // Функция NPV при заданной ставке y
  const npv = (y: number) => {
    let sum = 0;
    coupons.forEach((c) => {
      const t = (new Date(c.date).getTime() - today.getTime()) / (365.25 * 24 * 3600 * 1000);
      if (t > 0) sum += c.amount / Math.pow(1 + y, t);
    });
    const tM = yearsToMaturity;
    sum += nominal / Math.pow(1 + y, tM);
    return sum - price;
  };

  // Производная NPV по y
  const dnpv = (y: number) => {
    let sum = 0;
    coupons.forEach((c) => {
      const t = (new Date(c.date).getTime() - today.getTime()) / (365.25 * 24 * 3600 * 1000);
      if (t > 0) sum -= (t * c.amount) / Math.pow(1 + y, t + 1);
    });
    const tM = yearsToMaturity;
    sum -= (tM * nominal) / Math.pow(1 + y, tM + 1);
    return sum;
  };

  // Метод Ньютона
  let y = 0.1; // стартовая оценка 10%
  for (let i = 0; i < 50; i++) {
    const f = npv(y);
    const df = dnpv(y);
    if (Math.abs(df) < 1e-12) break;
    const next = y - f / df;
    if (Math.abs(next - y) < 1e-8) { y = next; break; }
    y = next;
  }
  return y;
};