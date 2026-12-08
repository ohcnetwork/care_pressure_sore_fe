import { PlusIcon } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useTranslation } from "@/hooks/useTranslation";

import { answer, canEdit, choiceOptions } from "@/lib/group";
import { PLUG_ROOT_CLASS } from "@/lib/plug-root";
import { cn } from "@/lib/utils";
import "@/style/index.css";
import type { GroupInputProps } from "@/types/host";

import { BodyMap } from "./BodyMap";
import { SoreRow } from "./SoreRow";

export default function PressureSoreInput({
  fields,
  rows,
  addRow,
  disabled,
}: GroupInputProps) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState("");
  const selectId = useId();
  const options = choiceOptions(fields.region).map(({ value }) => value);
  const canAdd =
    !disabled && canEdit(fields.region) && options.includes(selected);
  return (
    <div
      className={cn(PLUG_ROOT_CLASS, "flex min-w-0 flex-col gap-4 text-sm")}
      data-slot="pressure-sore-chart"
    >
      {!disabled && (
        <p className="text-muted-foreground print:hidden">
          {t("instructions")}
        </p>
      )}
      <div className="grid items-start gap-5 sm:grid-cols-[minmax(240px,340px)_minmax(0,1fr)] print:block">
        <div className="bg-soft-background mx-auto flex w-full max-w-[340px] flex-col gap-4 rounded-lg border p-4 sm:max-w-none print:mb-3 print:max-w-[260px]">
          <BodyMap
            selected={selected}
            options={options}
            rows={rows}
            disabled={disabled || !canEdit(fields.region)}
            onSelect={setSelected}
          />
          <div className="text-muted-foreground flex flex-wrap gap-3 text-xs">
            <LegendKey className="border-orange-800 bg-orange-300">
              {t("recorded")}
            </LegendKey>
            {!disabled && (
              <LegendKey className="border-primary-800 bg-primary-300">
                {t("selected")}
              </LegendKey>
            )}
          </div>
          {!disabled && (
            <Field className="gap-2 print:hidden">
              <FieldLabel htmlFor={selectId}>{t("region")}</FieldLabel>
              <Select
                value={options.includes(selected) ? selected : ""}
                onValueChange={(value) => setSelected(value)}
                disabled={!canEdit(fields.region)}
              >
                <SelectTrigger id={selectId} className="w-full">
                  <SelectValue placeholder={t("choose_region")} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(value)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                type="button"
                disabled={!canAdd}
                onClick={() => {
                  if (canAdd) addRow({ region: answer(selected) });
                }}
              >
                <PlusIcon />
                {t("add_sore")}
              </Button>
            </Field>
          )}
        </div>
        <div className="grid min-w-0 gap-3 print:block" aria-live="polite">
          {rows.length ? (
            rows.map((row, index) => (
              <SoreRow
                key={row.key}
                row={row}
                number={index + 1}
                disabled={disabled}
              />
            ))
          ) : (
            <Empty className="py-10">
              <EmptyHeader>
                <EmptyDescription>{t("no_sores")}</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </div>
      </div>
    </div>
  );
}

function LegendKey({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className={cn("size-2.5 border", className)} />
      {children}
    </span>
  );
}
