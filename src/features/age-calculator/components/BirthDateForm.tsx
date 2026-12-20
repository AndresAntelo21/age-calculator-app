import type { SubmitEvent } from "react";
import arrow from "../../../../assets/images/icon-arrow.svg";
import { fields, type Errors, type Field } from "../age";
import DateField from "./DateField";

type BirthDateFormProps = {
  errors: Errors;
  onCalculate: (input: Record<Field, string>) => Errors;
  onReset: () => void;
};

export default function BirthDateForm({
  errors,
  onCalculate,
  onReset,
}: BirthDateFormProps) {
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = onCalculate({
      day: String(data.get("day")),
      month: String(data.get("month")),
      year: String(data.get("year")),
    });

    const first = fields.find((field) => field in nextErrors);
    if (first) form.querySelector<HTMLInputElement>("#" + first)?.focus();
  }
  return (
    <form onSubmit={submit} noValidate onChange={onReset}>
      <div className="tablet:gap-400 grid grid-cols-[repeat(3,minmax(0,160px))] gap-200">
        {fields.map((field) => (
          <DateField key={field} field={field} error={errors[field]} />
        ))}
      </div>
      <div className="before:bg-grey-200 tablet:my-0 tablet:justify-end relative my-400 flex items-center justify-center before:absolute before:h-px before:w-full">
        <button
          className="hover:bg-grey-900 focus-visible:bg-grey-900 tablet:size-24 relative grid size-16 cursor-pointer place-items-center rounded-full bg-purple-500 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
          aria-label="Calculate age"
        >
          <img className="tablet:w-[46px] w-[26px]" src={arrow} alt="" />
        </button>
      </div>
    </form>
  );
}
