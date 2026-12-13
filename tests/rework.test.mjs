import assert from "node:assert/strict";
import test from "node:test";
import { estimateRework, formatReworkCurrency, formatReworkHours, reworkExample } from "../lib/rework.ts";

function estimate(patch = {}) {
  const result = estimateRework({ ...reworkExample, ...patch });
  assert.equal(result.ok, true, JSON.stringify(result));
  return result.estimate;
}

test("illustrative scenario computes month and year exactly", () => {
  assert.deepEqual(estimate(), {
    minuteHundredthsMonth: 132000,
    minuteHundredthsYear: 1584000,
    costCentsMonth: 99000,
    costCentsYear: 1188000,
  });
  assert.equal(formatReworkHours(132000), "22 h");
  assert.equal(formatReworkHours(1584000), "264 h");
  assert.equal(formatReworkCurrency(99000).replace(/\s/g, " "), "R$ 990,00");
  assert.equal(formatReworkCurrency(1188000).replace(/\s/g, " "), "R$ 11.880,00");
});

test("omitted hourly cost produces time only; explicit zero is valid", () => {
  assert.equal(estimate({ custo: "  " }).costCentsMonth, null);
  assert.equal(estimate({ custo: "" }).costCentsYear, null);
  assert.equal(estimate({ custo: "0" }).costCentsMonth, 0);
  assert.equal(estimate({ minutos: "0" }).costCentsMonth, 0);
});

test("decimal minutes and Brazilian grouping are parsed without truncation", () => {
  const fractional = estimate({ colaboradores: " 2 ", minutos: "1,5", dias: "20", custo: "1.234,56" });
  assert.equal(fractional.minuteHundredthsMonth, 6000);
  assert.equal(fractional.costCentsMonth, 123456);
  assert.equal(fractional.costCentsYear, 1481472);
  assert.deepEqual(estimate({ minutos: "1.5" }), estimate({ minutos: "1,5" }));
  assert.equal(estimate({ colaboradores: "1.234" }).minuteHundredthsMonth, 40722000);
});

test("round each period independently without compounding displayed months", () => {
  const small = estimate({ colaboradores: "1", minutos: "1", dias: "1", custo: "0,30" });
  assert.equal(small.costCentsMonth, 1);
  assert.equal(small.costCentsYear, 6);
  assert.equal(formatReworkHours(1), "Menos de 0,01 h");
  assert.equal(formatReworkHours(0), "0 h");
});

test("invalid required entries produce field-specific errors", () => {
  const errors = estimateRework({ colaboradores: "", minutos: " ", dias: "", custo: "" });
  assert.equal(errors.ok, false);
  assert.deepEqual(Object.keys(errors.errors), ["colaboradores", "minutos", "dias"]);
});

test("range and locale rules reject invalid, ambiguous, negative and non-finite inputs", () => {
  for (const [field, values] of Object.entries({
    colaboradores: ["0", "-1", "1,5", "1.00", "10001", "Infinity"],
    minutos: ["-1", "1440,01", "1,2,3", "1,111", "1,234.50", "NaN", "1e2", "60 min"],
    dias: ["0", "32", "2,1", "3.000", "1,00"],
    custo: ["-1", "100.000,01", "1+2", "R$ 45", "1.2.3"],
  })) {
    for (const value of values) {
      const r = estimateRework({ ...reworkExample, [field]: value });
      assert.equal(r.ok, false, `${field}: ${value}`);
      assert.ok(r.errors[field], `${field}: ${value}`);
    }
  }
});

test("upper bounds remain finite and exact in cents", () => {
  const max = estimate({ colaboradores: "10.000", minutos: "1.440", dias: "31", custo: "100.000" });
  assert.equal(max.minuteHundredthsMonth, 44640000000);
  assert.equal(max.costCentsMonth, 74400000000000);
  assert.equal(max.costCentsYear, 892800000000000);
  assert.ok(Number.isSafeInteger(max.costCentsYear));
});
