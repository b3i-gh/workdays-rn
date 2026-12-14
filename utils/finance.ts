export function calcTaxesFromGross(gross: number) {
  const redditoImponibile = gross * 0.67;
  const impostaSostitutiva = redditoImponibile * 0.05;
  const contributiInps = redditoImponibile * 0.2607;
  const net = gross - impostaSostitutiva - contributiInps;

  return {
    redditoImponibile,
    impostaSostitutiva,
    contributiInps,
    net,
  };
}

export function dailyRateForYear(year: number): number {
  return year >= 2027 ? 230 : 220;
}

export function calcPayments2026(gross2025: number, gross2026: number) {
  const previous = calcTaxesFromGross(gross2025);
  const current = calcTaxesFromGross(gross2026);
  const previousTaxAdvance =
    previous.impostaSostitutiva > 51.65 ? previous.impostaSostitutiva : 0;
  const taxBalance = current.impostaSostitutiva - previousTaxAdvance;
  const inpsBalance = current.contributiInps - previous.contributiInps * 0.8;

  const taxAdvance =
    current.impostaSostitutiva > 51.65 ? current.impostaSostitutiva : 0;
  const firstTaxAdvance = taxAdvance >= 257.52 ? taxAdvance / 2 : 0;
  const secondTaxAdvance = taxAdvance - firstTaxAdvance;
  const inpsAdvance = current.contributiInps * 0.4;

  return {
    taxBalance,
    inpsBalance,
    firstTaxAdvance,
    secondTaxAdvance,
    inpsAdvance,
    june: Math.max(0, taxBalance) + Math.max(0, inpsBalance) + firstTaxAdvance + inpsAdvance,
    november: secondTaxAdvance + inpsAdvance,
  };
}