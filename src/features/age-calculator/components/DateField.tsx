import type { Field } from "../age";

type DateFieldProps = { field: Field; error?: string };

export default function DateField({ field, error }: DateFieldProps) {
  const invalid = error !== undefined;
  const length = field === "year" ? 4 : 2;
  // An impossible calendar date shares one message across all three fields.
  const errorId = error ? field + "-error" : "day-error";
  return (
    <div className="group">
      <label
        className="text-preset-5 text-grey-500 tablet:mb-100 tablet:text-preset-4 mb-50 block tracking-[0.25em] uppercase group-has-aria-invalid:text-red-400"
        htmlFor={field}
      >
        {field}
      </label>
      <input
        className="border-grey-200 text-preset-3 placeholder:text-grey-900/50 tablet:px-[23px] tablet:text-preset-2 w-full rounded-lg border px-[clamp(8px,10cqw_-_14px,15px)] py-[11px] caret-purple-500 focus:outline-1 focus:-outline-offset-1 focus:outline-purple-500 aria-invalid:border-red-400 aria-invalid:focus:outline-offset-2"
        id={field}
        name={field}
        required
        inputMode="numeric"
        autoComplete={"bday-" + field}
        placeholder={field[0].toUpperCase().repeat(length)}
        maxLength={length}
        aria-invalid={invalid}
        aria-describedby={invalid ? errorId : undefined}
      />
      {error && (
        <p
          className="text-preset-5 tablet:text-preset-4 mt-100 font-normal text-red-400 italic"
          id={errorId}
        >
          {error}
        </p>
      )}
    </div>
  );
}
