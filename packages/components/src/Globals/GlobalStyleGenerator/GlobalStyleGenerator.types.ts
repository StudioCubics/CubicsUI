import type { GlobalCssVars } from "../GlobalCssVars/GlobalCssVars.types";

export type FieldsByGroup = {
  group: keyof GlobalCssVars;
  fields: Field[];
}[];

export type FieldKind =
  | { kind: "color" }
  | { kind: "length"; unit: string; step?: number }
  | { kind: "number"; step?: number }
  | { kind: "text" }
  /** Computed from other vars (calc / color-mix), follows its source automatically */
  | { kind: "derived" };

// Mapped over GlobalCssVars: TypeScript errors if a token is missing here
export type FieldsConfig = {
  [G in keyof GlobalCssVars]: Record<keyof GlobalCssVars[G], FieldKind>;
};

export type Field = Exclude<FieldKind, { kind: "derived" }> & {
  group: keyof GlobalCssVars;
  key: string;
  name: string;
};
