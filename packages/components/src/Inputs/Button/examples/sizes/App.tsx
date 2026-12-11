import { Button, type ButtonProps } from "@cubicsui/components";

const variants: ButtonProps["variant"][] = [
  undefined, // This is the default
  "outlined",
  "contained",
];
export default function App() {
  return (
    <div>
      {variants.map((v) => (
        <div key={v ?? "default"}>
          <h5>{v ?? "default"}</h5>
          <Button variant={v} size="xs">
            Extra small
          </Button>
          <Button variant={v} size="sm">
            Small
          </Button>
          <Button variant={v} size="md">
            Medium
          </Button>
          <Button variant={v} size="lg">
            Large
          </Button>
          <Button variant={v} size="xl">
            Extra Large
          </Button>
        </div>
      ))}
    </div>
  );
}
