"use client";

import {
  cmykFormat,
  hexFormat,
  hslFormat,
  hsvFormat,
  hwbFormat,
  labFormat,
  lchFormat,
  oklabFormat,
  oklchFormat,
  rgbFormat,
} from "@cubicsui/colors/format";
import {
  Button,
  ColorPicker,
  type ColorPickerProps,
} from "@cubicsui/components";
import { useState } from "react";

export function PickerSample(props: ColorPickerProps) {
  const { id, ...rest } = props;
  return (
    <>
      <Button popoverTarget={id}>Open the {id} picker </Button>
      {/* @ts-ignore */}
      <ColorPicker id={id} {...rest} />
    </>
  );
}

/** Single format: no format Select is shown, the first format is the initial one */
export function Formats() {
  return (
    <>
      <PickerSample id="formatHex" formats={[hexFormat]} />
      <PickerSample id="formatCmyk" formats={[cmykFormat]} />
      <PickerSample id="formatCmykAlpha" formats={[cmykFormat]} alpha />
      {/* Multiple formats: tests the Select, committing and switching between lossy formats */}
      <PickerSample
        id="formatsCss"
        formats={[hslFormat, hwbFormat, hexFormat]}
      />
      <PickerSample
        id="formatsWide"
        formats={[oklchFormat, oklabFormat, labFormat, lchFormat]}
        alpha
      />
      <PickerSample
        id="formatsAll"
        formats={[
          rgbFormat,
          hsvFormat,
          hslFormat,
          hwbFormat,
          hexFormat,
          cmykFormat,
          labFormat,
          lchFormat,
          oklabFormat,
          oklchFormat,
        ]}
        alpha
      />
    </>
  );
}

export function FormatOptions() {
  return (
    <>
      <PickerSample
        id="optRoundTo"
        formats={[rgbFormat, hslFormat]}
        formatOptions={{ roundTo: 3 }}
      />
      {/* precision is keyed by format key, an array is per channel */}
      <PickerSample
        id="optPrecision"
        formats={[oklabFormat, oklchFormat]}
        formatOptions={{ precision: { oklab: [1, 4, 4], oklch: 3 } }}
      />
      <PickerSample
        id="optHexLower"
        formats={[hexFormat]}
        formatOptions={{ hexCase: "lower" }}
      />
      <PickerSample
        id="optHexShort"
        formats={[hexFormat]}
        defaultColor="#ff0000"
        formatOptions={{ hexShort: true }}
      />
      <PickerSample
        id="optAlphaFraction"
        formats={[rgbFormat]}
        alpha
        formatOptions={{ alphaAsFraction: true }}
      />
      {/* Typed values outside a channel's min/max are clamped, try 999 in any field */}
      <PickerSample
        id="optClampInputs"
        formats={[hslFormat]}
        formatOptions={{ clampInputs: true }}
      />
    </>
  );
}

/** Shows the value reported by the picker, to check that the callbacks give the final value */
export function Events() {
  const [live, setLive] = useState<unknown>(null);
  const [final, setFinal] = useState<unknown>(null);
  return (
    <>
      <PickerSample
        id="eventsPicker"
        alpha
        formats={[hexFormat, rgbFormat]}
        onChange={setLive}
        onClose={setFinal}
      />
      <p>
        onChange: <code>{JSON.stringify(live)}</code>
      </p>
      <p>
        onClose: <code>{JSON.stringify(final)}</code>
      </p>
    </>
  );
}
