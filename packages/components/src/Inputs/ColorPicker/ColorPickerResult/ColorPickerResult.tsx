import { colorAlphaFormat } from "@cubicsui/colors";
import type { Vector3DA } from "@cubicsui/types";
import { cn, mergeEvents, mergeRefs } from "@cubicsui/utils";
import { type ReactElement, useMemo, useState } from "react";
import { CardFooter } from "../../../Display/Card/CardFooter/CardFooter";
import { Select } from "../../Select/Select";
import { TextInput } from "../../TextInput/TextInput";
import type { TextInputProps } from "../../TextInput/TextInput.types";
import { useColorPicker } from "../ColorPicker";
import type { ColorPickerResultProps } from "../ColorPicker.types";
import styles from "./ColorPickerResult.module.css";

const textInputBaseProps: TextInputProps = {
  size: "xs",
  htmlSize: 1,
  fullWidth: true,
  disableInputWidth: true,
};

export function ColorPickerResult(props: ColorPickerResultProps): ReactElement {
  const { className, slotProps = {}, ...rest } = props;
  const {
    currentColor,
    alphaPos,
    alpha,
    setColor,
    colorResultCanvas,
    formats,
    formatOptions,
  } = useColorPicker();
  const [formatKey, setFormatKey] = useState(formats[0].key);
  // text being typed, keyed by input index (or "alpha"), so partial input isn't overwritten
  const [draft, setDraft] = useState<Record<string, string>>({});
  // last committed values, shown as typed while the color still matches (lossy formats like cmyk)
  const [committed, setCommitted] = useState<{
    formatKey: string;
    rgb: Vector3DA;
    values: string[];
  } | null>(null);

  const alphaFormat = useMemo(
    () => colorAlphaFormat(formatOptions),
    [formatOptions],
  );
  const spec = formats.find((f) => f.key === formatKey) ?? formats[0];
  const display =
    committed &&
    committed.formatKey === spec.key &&
    committed.rgb.every((v, i) => v === currentColor[i])
      ? committed.values
      : spec.toInputs(currentColor, formatOptions);

  /** Parses all inputs and applies them to the picker */
  function commit() {
    const values = display.map((d, i) => draft[i] ?? d);
    const rgb = spec.fromInputs(values, formatOptions);
    if (rgb) {
      setColor(rgb);
      // clampInputs: show the clamped values, not the raw typed text
      setCommitted(
        formatOptions.clampInputs ? null : { formatKey: spec.key, rgb, values },
      );
    }
    setDraft({});
  }

  function commitAlpha(text: string) {
    const a = alphaFormat.fromInput(text);
    if (a !== null) setColor(currentColor, a);
    setDraft({});
  }

  return (
    <CardFooter overflowMargin className={cn(className, styles.root)} {...rest}>
      <div
        {...slotProps.inputs}
        className={cn(slotProps.inputs?.className, styles.inputs)}
      >
        {formats.length > 1 && (
          <Select
            fullWidth
            size="sm"
            {...slotProps.formatSelect}
            value={spec.key}
            onChange={(e) => {
              slotProps.formatSelect?.onChange?.(e);
              setFormatKey(e.target.value);
              setDraft({});
            }}
          >
            {formats.map((f) => (
              <option
                {...slotProps.formatSelectOption}
                key={f.key}
                value={f.key}
              >
                {f.label}
              </option>
            ))}
          </Select>
        )}
        <div
          {...slotProps.inputFragments}
          className={cn(
            slotProps.inputFragments?.className,
            styles.inputFragments,
          )}
        >
          {display.map((d, i) => (
            <TextInput
              label={spec.fragmentMeta[i].label}
              endAdornment={spec.fragmentMeta[i].pct ? "%" : undefined}
              {...textInputBaseProps}
              {...slotProps.fragmentTextInput}
              key={`${spec.key}-${i}`}
              value={draft[i] ?? d}
              onChange={mergeEvents(
                slotProps.fragmentTextInput?.onChange,
                (e) => setDraft((p) => ({ ...p, [i]: e.target.value })),
              )}
              onBlur={mergeEvents(slotProps.fragmentTextInput?.onBlur, commit)}
              onKeyDown={mergeEvents(
                slotProps.fragmentTextInput?.onKeyDown,
                (e) => e.key === "Enter" && commit(),
              )}
            />
          ))}
          {alpha && (
            <TextInput
              label={alphaFormat.label}
              endAdornment={alphaFormat.pct ? "%" : undefined}
              {...textInputBaseProps}
              {...slotProps.fragmentTextInput}
              value={draft.alpha ?? alphaFormat.toInput(alphaPos)}
              onChange={mergeEvents(
                slotProps.fragmentTextInput?.onChange,
                (e) => setDraft((p) => ({ ...p, alpha: e.target.value })),
              )}
              onBlur={mergeEvents(slotProps.fragmentTextInput?.onBlur, (e) =>
                commitAlpha(e.target.value),
              )}
              onKeyDown={mergeEvents(
                slotProps.fragmentTextInput?.onKeyDown,
                (e) => e.key === "Enter" && commitAlpha(e.currentTarget.value),
              )}
            />
          )}
        </div>
      </div>
      <div
        {...slotProps.colorResultWrapper}
        className={cn(
          slotProps.colorResultWrapper?.className,
          styles.colorResultWrapper,
        )}
      >
        <canvas
          width={36}
          height={36}
          {...slotProps.colorResult}
          className={cn(slotProps.colorResult?.className, styles.colorResult)}
          ref={mergeRefs(slotProps.colorResult?.ref, colorResultCanvas)}
        />
      </div>
    </CardFooter>
  );
}
