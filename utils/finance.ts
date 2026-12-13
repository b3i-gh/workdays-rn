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

export type TaxInputs2026 = {
  contributionsPaid: number;
  taxAdvancePaid: number;
  inpsAdvancePaid: number;
};

export function calcPayments2026(gross: number, inputs: TaxInputs2026) {
  const taxableIncome = gross * 0.67;
  const tax = Math.max(0, taxableIncome - inputs.contributionsPaid) * 0.05;
  const inps = taxableIncome * 0.2607;
  const taxBalance = tax - inputs.taxAdvancePaid;
  const inpsBalance = inps - inputs.inpsAdvancePaid;

  const taxAdvance = tax > 51.65 ? tax : 0;
  const firstTaxAdvance = taxAdvance >= 257.52 ? taxAdvance / 2 : 0;
  const secondTaxAdvance = taxAdvance - firstTaxAdvance;
  const inpsAdvance = inps * 0.4;

  return {
    tax,
    inps,
    taxBalance,
    inpsBalance,
    firstTaxAdvance,
    secondTaxAdvance,
    inpsAdvance,
    june: Math.max(0, taxBalance) + Math.max(0, inpsBalance) + firstTaxAdvance + inpsAdvance,
    november: secondTaxAdvance + inpsAdvance,
  };
}