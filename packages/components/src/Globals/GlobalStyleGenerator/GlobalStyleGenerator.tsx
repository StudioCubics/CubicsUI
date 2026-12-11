"use client";

import { type ReactElement, useCallback, useEffect, useState } from "react";
import { Button } from "../../Inputs/Button/Button";
import { Flex } from "../../Layout/Flex/Flex";
import { THEME_ATTRS } from "../GlobalCssVars/GlobalCssVars.utils";
import type { Field } from "./GlobalStyleGenerator.types";
import { getFields, readValues } from "./GlobalStyleGenerator.utils";

const { allFields, fieldsByGroup } = getFields();

export function GlobalStyleGenerator(): ReactElement {
  const [values, setValues] = useState<Record<string, string>>({});

  // Writes a var as an inline style on <html> (wins over the [data-theme] rules
  // as long as data-theme is set on <html>)
  const apply = useCallback((f: Field, v: string) => {
    document.documentElement.style.setProperty(
      f.name,
      f.kind === "length" ? `${v}${f.unit}` : v,
    );
  }, []);

  // Initial read, plus re-read when theme attributes change
  useEffect(() => {
    setValues(readValues(allFields));
    const obs = new MutationObserver(() => {
      // Drop overrides so the new theme's values are shown
      allFields.forEach((f) =>
        document.documentElement.style.removeProperty(f.name),
      );
      setValues(readValues(allFields));
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [...THEME_ATTRS],
    });
    return () => obs.disconnect();
  }, []);

  function onChange(f: Field, v: string) {
    setValues((prev) => ({ ...prev, [f.name]: v }));
    apply(f, v);
  }

  function reset() {
    allFields.forEach((f) =>
      document.documentElement.style.removeProperty(f.name),
    );
    setValues(readValues(allFields));
  }

  // Copies only the changed vars as CSS
  function copy() {
    const style = document.documentElement.style;
    const lines = allFields
      .map((f) => [f.name, style.getPropertyValue(f.name)] as const)
      .filter(([, v]) => v)
      .map(([n, v]) => `  ${n}: ${v};`);
    navigator.clipboard.writeText(`:root {\n${lines.join("\n")}\n}`);
  }

  return (
    <Flex column as={"form"} onSubmit={(e) => e.preventDefault()} gap={6} p={4}>
      {fieldsByGroup.map(({ group, fields }) => (
        <fieldset key={group} style={{ display: "grid", gap: "var(--gap-2)" }}>
          <legend className="h5">{group}</legend>
          {fields.map((f) => (
            <label
              key={f.name}
              className="code"
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "var(--gap-4)",
              }}
            >
              {f.name}
              {f.kind === "color" && (
                <input
                  type="color"
                  value={values[f.name] ?? "#000000"}
                  onChange={(e) => onChange(f, e.target.value)}
                />
              )}
              {(f.kind === "length" || f.kind === "number") && (
                <span>
                  <input
                    type="number"
                    step={f.step}
                    value={values[f.name] ?? ""}
                    onChange={(e) => onChange(f, e.target.value)}
                    style={{ width: "6em" }}
                  />
                  {f.kind === "length" && ` ${f.unit}`}
                </span>
              )}
              {f.kind === "text" && (
                <input
                  type="text"
                  value={values[f.name] ?? ""}
                  onChange={(e) => onChange(f, e.target.value)}
                  style={{ width: "20em" }}
                />
              )}
            </label>
          ))}
        </fieldset>
      ))}

      <Flex justify="center" gap={2}>
        <Button type="button" onClick={reset}>
          Reset
        </Button>
        <button type="button" onClick={copy}>
          Copy changed CSS
        </button>
      </Flex>
    </Flex>
  );
}
