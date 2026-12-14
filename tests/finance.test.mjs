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

test("2026 balances deduct estimated 2025-based advances separately for tax and INPS", () => {
  const result = calcPayments2026(40000, 50000);
  close(result.taxBalance, 335);
  close(result.inpsBalance, 3144.042);
  close(result.firstTaxAdvance, 837.5);
  close(result.secondTaxAdvance, 837.5);
  close(result.inpsAdvance, 3493.38);
  close(result.june, 7809.922);
  close(result.november, 4330.88);
});

test("tax advance thresholds apply both to prior and current years", () => {
  const grossFromTax = (tax) => tax / 0.05 / 0.67;
  const fromTax = (tax) => calcPayments2026(0, grossFromTax(tax));
  close(fromTax(51).secondTaxAdvance, 0);
  close(fromTax(100).firstTaxAdvance, 0);
  close(fromTax(100).secondTaxAdvance, 100);
  close(fromTax(300).firstTaxAdvance, 150);
  close(fromTax(300).secondTaxAdvance, 150);
  close(calcPayments2026(grossFromTax(51), grossFromTax(100)).taxBalance, 100);
  close(calcPayments2026(grossFromTax(100), grossFromTax(300)).taxBalance, 200);
});

test("estimated overpayments are credits, not negative June payments", () => {
  const result = calcPayments2026(10000, 0);
  close(result.taxBalance, -335);
  close(result.inpsBalance, -1397.352);
  assert.equal(result.june, 0);
});
