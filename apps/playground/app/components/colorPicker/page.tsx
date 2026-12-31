import { PageLayout } from "@cubicsui/components";
import { Events, FormatOptions, Formats, PickerSample } from "./client";

export default function Page() {
  return (
    <PageLayout title={<code>{"<ColorPicker/>"}</code>}>
      <h2>Basics</h2>
      <PickerSample id="colorPicker" />
      <PickerSample id="colorPickerAlpha" alpha />

      <h2>defaultColor</h2>
      {/* Any CSS color string, read once on mount */}
      <PickerSample id="colorPickerDefaultHex" defaultColor="#3b82f6" />
      <PickerSample
        id="colorPickerDefaultOklch"
        defaultColor="oklch(0.7 0.15 150)"
      />
      <PickerSample id="colorPickerDefaultGray" defaultColor="#808080" />
      <PickerSample
        id="colorPickerDefaultAlpha"
        defaultColor="rgb(255 0 0 / 0.5)"
        alpha
      />
      <PickerSample id="colorPickerDefaultInvalid" defaultColor="not-a-color" />

      <hr />
      <h2>formats</h2>
      <Formats />

      <hr />
      <h2>formatOptions</h2>
      <FormatOptions />

      <hr />
      <h2>Events</h2>
      <Events />
    </PageLayout>
  );
}
