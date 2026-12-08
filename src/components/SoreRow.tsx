import { Trash2Icon } from "lucide-react";
import { useId } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { useTranslation } from "@/hooks/useTranslation";

import {
  answer,
  canEdit,
  canRemove,
  choiceOptions,
  fieldValue,
  soreArea,
} from "@/lib/group";
import { cn } from "@/lib/utils";
import type { GroupRow } from "@/types/host";

interface SoreRowProps {
  row: GroupRow;
  number: number;
  disabled: boolean;
}

const WIDE_FIELDS = new Set(["region", "description"]);

export function SoreRow({ row, number, disabled }: SoreRowProps) {
  const { t } = useTranslation();
  const id = useId();
  const area = soreArea(row.fields);
  const Fields = disabled ? "dl" : "div";
  return (
    <Card
      size="sm"
      role="region"
      data-slot="pressure-sore"
      aria-label={t("sore_number", { number })}
      className="break-inside-avoid print:mb-3"
    >
      <CardHeader>
        <CardTitle role="heading" aria-level={4}>
          {t("sore_number", { number })}
        </CardTitle>
        {!disabled && (
          <CardAction>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-destructive print:hidden"
              disabled={!canRemove(row)}
              onClick={() => {
                if (canRemove(row)) row.remove();
              }}
            >
              <Trash2Icon />
              {t("remove_sore", { number })}
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <Fields className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Object.entries(row.fields).map(([key, field]) => {
            if (!field || field.hidden) return null;
            const value = fieldValue(field);
            const label = t(key, {
              defaultValue: t(key) === key ? field.question.text : t(key),
            });
            const wide = WIDE_FIELDS.has(key) && "sm:col-span-2";
            if (disabled)
              return (
                <div key={key} className={cn("flex flex-col gap-1", wide)}>
                  <dt className="text-muted-foreground text-xs font-medium">
                    {label}
                  </dt>
                  <dd className="m-0 font-medium wrap-anywhere whitespace-pre-wrap">
                    {value === undefined || value === ""
                      ? t("not_recorded")
                      : field.question.type === "choice"
                        ? t(String(value))
                        : String(value)}
                  </dd>
                </div>
              );
            const locked = !canEdit(field);
            const controlId = `${id}-${key}`;
            const errorId = `${controlId}-error`;
            const invalid = field.errors.length > 0;
            const control = {
              id: controlId,
              disabled: locked,
              "aria-invalid": invalid || undefined,
              "aria-describedby": invalid ? errorId : undefined,
              required: !!field.question.required,
            };
            const change = (next: string) => {
              if (!locked)
                row.onChange({
                  [key]: answer(next, field.question.type === "decimal"),
                });
            };
            const options = choiceOptions(field);
            return (
              <Field key={key} className={cn("gap-1.5", wide)}>
                <FieldLabel htmlFor={controlId}>
                  {label}
                  {field.question.required && (
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  )}
                </FieldLabel>
                {field.question.type === "choice" ? (
                  <Select
                    value={value === undefined ? "" : String(value)}
                    onValueChange={(next) => change(next ?? "")}
                    disabled={locked}
                  >
                    <SelectTrigger
                      id={controlId}
                      aria-invalid={control["aria-invalid"]}
                      aria-describedby={control["aria-describedby"]}
                      className="w-full"
                    >
                      <SelectValue placeholder={t("choose_value")} />
                    </SelectTrigger>
                    <SelectContent>
                      {value !== undefined &&
                        !options.some(
                          (option) => option.value === String(value),
                        ) && (
                          <SelectItem value={String(value)}>
                            {String(value)}
                          </SelectItem>
                        )}
                      {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {t(option.value)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : field.question.type === "text" ? (
                  <Textarea
                    {...control}
                    rows={2}
                    value={value ?? ""}
                    onChange={(event) => change(event.target.value)}
                  />
                ) : (
                  <Input
                    {...control}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={value ?? ""}
                    onChange={(event) => change(event.target.value)}
                  />
                )}
                {invalid && (
                  <FieldError id={errorId}>
                    {field.errors.map((error, index) => (
                      <span key={index} className="block">
                        {error.msg ?? error.error}
                      </span>
                    ))}
                  </FieldError>
                )}
              </Field>
            );
          })}
        </Fields>
      </CardContent>
      {area !== undefined && (
        <CardFooter
          data-slot="pressure-sore-area"
          className="text-muted-foreground border-t pt-3"
        >
          <p>
            {t("area")}:{" "}
            <strong className="text-foreground tabular-nums">
              {area.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </strong>
          </p>
        </CardFooter>
      )}
    </Card>
  );
}
