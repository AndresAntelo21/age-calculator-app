export const fields = ["day", "month", "year"] as const;
export type Field = (typeof fields)[number];
export type Errors = Partial<Record<Field, string>>;
export type Age = { years: number; months: number; days: number };

// UTC keeps calendar days independent of daylight saving time.
function date(year: number, month: number, day: number) {
  const value = new Date(0);
  value.setUTCFullYear(year, month - 1, day);
  return value.getTime();
}

export function calculate(
  input: Record<Field, string>,
  now = new Date(),
): { errors: Errors; age?: Age } {
  const errors: Errors = {};
  const [day, month, year] = fields.map((field) => Number(input[field]));
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const today = date(currentYear, currentMonth, now.getDate());
  for (const field of fields) {
    if (!input[field]) errors[field] = "This field is required";
    else if (!/^\d+$/.test(input[field]) || Number(input[field]) < 1)
      errors[field] = "Must be a valid " + field;
  }
  if (day > 31) errors.day = "Must be a valid day";
  if (month > 12) errors.month = "Must be a valid month";
  if (year > currentYear) errors.year = "Must be in the past";
  if (Object.keys(errors).length) return { errors };
  const birth = date(year, month, day);
  if (new Date(birth).getUTCDate() !== day)
    return { errors: { day: "Must be a valid date", month: "", year: "" } };
  if (birth > today) return { errors: { year: "Must be in the past" } };

  // Clamp birthdays on the 29th-31st to the last day of shorter months.
  function anniversary(offset: number) {
    const target = month + offset;
    const last = new Date(date(year, target + 1, 0)).getUTCDate();
    return date(year, target, Math.min(day, last));
  }
  let elapsed = (currentYear - year) * 12 + currentMonth - month;
  if (anniversary(elapsed) > today) elapsed--;
  return {
    errors,
    age: {
      years: Math.floor(elapsed / 12),
      months: elapsed % 12,
      days: (today - anniversary(elapsed)) / 86400000,
    },
  };
}
