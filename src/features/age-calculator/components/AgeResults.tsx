import { useCountUp } from "@/shared/hooks/use-count-up";
import type { Age } from "../age";

const units = ["years", "months", "days"] as const;

export default function AgeResults({ age }: { age?: Age }) {
  const progress = useCountUp(age !== undefined);
  return (
    <div
      className="text-preset-1 max-tablet:leading-[1.106] italic"
      aria-hidden="true"
    >
      {units.map((unit) => {
        const value = age?.[unit];
        return (
          <div
            key={unit}
            className="flex items-baseline gap-[min(3.4cqw,10px)] data-long:text-[length:min(15cqw,104px)]"
            data-long={(value !== undefined && value >= 100) || undefined}
          >
            <span className="text-purple-500">
              {value === undefined ? "--" : Math.round(value * progress)}
            </span>{" "}
            {value === 1 ? unit.slice(0, -1) : unit}
          </div>
        );
      })}
    </div>
  );
}
