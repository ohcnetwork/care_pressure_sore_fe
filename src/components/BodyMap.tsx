import { useTranslation } from "@/hooks/useTranslation";

import { bodyPaths, fieldValue } from "@/lib/group";
import type { GroupRow } from "@/types/host";

interface BodyMapProps {
  selected: string;
  options: readonly string[];
  rows: readonly GroupRow[];
  disabled: boolean;
  onSelect: (region: string) => void;
}

/** Recorded regions use CARE's orange scale; the selection uses its primary. */
const REGION_CLASS =
  "fill-strong-background stroke-transparent stroke-2 outline-none transition-colors data-[recorded=true]:fill-orange-300 data-[recorded=true]:stroke-orange-800 data-[selected=true]:fill-primary-300 data-[selected=true]:stroke-primary-800 data-[selected=true]:stroke-4 [&[role=button]]:cursor-pointer [&[role=button]]:hover:stroke-stronger-border [&[role=button]]:hover:stroke-4 [&[role=button]]:focus-visible:stroke-ring [&[role=button]]:focus-visible:stroke-[6]";

export function BodyMap({
  selected,
  options,
  rows,
  disabled,
  onSelect,
}: BodyMapProps) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-2 gap-4">
      {(["anterior", "posterior"] as const).map((side) => (
        <figure key={side} className="m-0 min-w-0">
          <figcaption className="mb-3 text-center text-sm font-semibold">
            {t(side)}
          </figcaption>
          <svg
            viewBox="0 0 344.7 932.661"
            aria-label={t(side)}
            role="group"
            className="block h-auto w-full"
          >
            {bodyPaths
              .filter((part) => part.side === side)
              .map((part) => {
                const count = rows.filter(
                  (row) => fieldValue(row.fields.region) === part.id,
                ).length;
                const editable = !disabled && options.includes(part.id);
                const label = t("region_findings", {
                  region: t(part.id),
                  count,
                });
                return (
                  <path
                    key={part.id}
                    d={part.d}
                    transform={part.transform}
                    className={REGION_CLASS}
                    data-region={part.id}
                    data-recorded={count > 0}
                    data-selected={selected === part.id && !disabled}
                    role={editable ? "button" : "img"}
                    tabIndex={editable ? 0 : undefined}
                    aria-label={label}
                    aria-pressed={editable ? selected === part.id : undefined}
                    onClick={() => {
                      if (editable) onSelect(part.id);
                    }}
                    onKeyDown={(event) => {
                      if (
                        editable &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        onSelect(part.id);
                      }
                    }}
                  >
                    <title>{label}</title>
                  </path>
                );
              })}
          </svg>
        </figure>
      ))}
    </div>
  );
}
