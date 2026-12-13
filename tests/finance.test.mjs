import test from "node:test";
import assert from "node:assert/strict";
import { calcPayments2026, calcTaxesFromGross, dailyRateForYear } from "../utils/finance.ts";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test("daily rates follow the work year, not the invoice payment year", () => {
  assert.equal(dailyRateForYear(2025), 220);
  assert.equal(dailyRateForYear(2026), 220);
  assert.equal(dailyRateForYear(2027), 230);
  assert.equal(dailyRateForYear(2028), 230);
  close(calcTaxesFromGross(220).net, 220 * (1 - 0.67 * (0.05 + 0.2607)));
});

test("2026 balances deduct paid advances, while 2027 advances use the historical amount", () => {
  const result = calcPayments2026(50000, {
    contributionsPaid: 6000,
    taxAdvancePaid: 400,
    inpsAdvancePaid: 3000,
  });
  close(result.tax, 1375);
  close(result.inps, 8733.45);
  close(result.taxBalance, 975);
  close(result.inpsBalance, 5733.45);
  close(result.firstTaxAdvance, 687.5);
  close(result.secondTaxAdvance, 687.5);
  close(result.inpsAdvance, 3493.38);
  close(result.june, 10889.33);
  close(result.november, 4180.88);
});

test("tax advance thresholds and deductible contribution limit", () => {
  const zero = { contributionsPaid: 0, taxAdvancePaid: 0, inpsAdvancePaid: 0 };
  const fromTax = (tax) => calcPayments2026(tax / 0.05 / 0.67, zero);
  close(fromTax(51).secondTaxAdvance, 0);
  close(fromTax(100).firstTaxAdvance, 0);
  close(fromTax(100).secondTaxAdvance, 100);
  close(fromTax(300).firstTaxAdvance, 150);
  close(fromTax(300).secondTaxAdvance, 150);
  close(calcPayments2026(1000, { ...zero, contributionsPaid: 1000 }).tax, 0);
});

test("overpayments are credits, not negative June payments", () => {
  const result = calcPayments2026(0, {
    contributionsPaid: 0,
    taxAdvancePaid: 200,
    inpsAdvancePaid: 300,
  });
  assert.equal(result.taxBalance, -200);
  assert.equal(result.inpsBalance, -300);
  assert.equal(result.june, 0);
});
