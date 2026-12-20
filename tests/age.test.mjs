import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../src/features/age-calculator/age.ts";

const check = (day, month, year, today = "2023-01-19") =>
  calculate({ day, month, year }, new Date(today + "T12:00:00"));
test("design example and birthday", () => {
  assert.deepEqual(check("24", "09", "1984").age, {
    years: 38,
    months: 3,
    days: 26,
  });
  assert.deepEqual(check("19", "01", "2023").age, {
    years: 0,
    months: 0,
    days: 0,
  });
});
test("month ends and leap years", () => {
  assert.deepEqual(check("31", "01", "2024", "2024-03-01").age, {
    years: 0,
    months: 1,
    days: 1,
  });
  assert.deepEqual(check("29", "02", "2000", "2023-02-28").age, {
    years: 23,
    months: 0,
    days: 0,
  });
  assert.ok(check("29", "02", "1900").errors.day);
});
test("empty, invalid and future dates", () => {
  assert.equal(Object.keys(check("", "", "").errors).length, 3);
  assert.equal(Object.keys(check("32", "13", "2030").errors).length, 3);
  assert.ok(check("31", "04", "1991").errors.day);
  assert.ok(check("20", "01", "2023").errors.year);
  assert.ok(check("ab", "02", "2000").errors.day);
});
