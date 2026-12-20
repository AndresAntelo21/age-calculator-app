import { useState } from "react";
import { calculate, type Field } from "../age";
import BirthDateForm from "./BirthDateForm";
import AgeResults from "./AgeResults";

export default function AgeCalculator() {
  const [result, setResult] = useState<ReturnType<typeof calculate>>({
    errors: {},
  });
  const [run, setRun] = useState(0);
  const { age, errors } = result;
  function handleCalculate(input: Record<Field, string>) {
    const next = calculate(input);
    setResult(next);
    setRun((n) => n + 1);
    return next.errors;
  }
  return (
    <>
      <BirthDateForm
        errors={errors}
        onCalculate={handleCalculate}
        onReset={() => setResult({ errors: {} })}
      />
      <AgeResults key={run} age={age} />
      <output className="sr-only">
        {age
          ? Object.entries(age)
              .map(
                ([unit, n]) => n + " " + (n === 1 ? unit.slice(0, -1) : unit),
              )
              .join(", ")
          : Object.values(errors).filter(Boolean).join(". ")}
      </output>
    </>
  );
}
