import { Button, type ButtonProps } from "@cubicsui/components";
export default function App() {
  const variants: ButtonProps["variant"][] = [
    undefined, // This is the default
    "outlined",
    "contained",
  ];
  const colors: ButtonProps["color"][] = [
    undefined, // This is the default
    "primary",
    "secondary",
    "tertiary",
    "error",
    "warn",
    "success",
  ];
  return (
    <div>
      {variants.map((v) => (
        <div key={v ?? "default"}>
          <h5>{v ?? "default"}</h5>
          {colors.map((c) => (
            <Button key={c ?? "default"} variant={v} color={c}>
              {c ?? "default"}
            </Button>
          ))}
        </div>
      ))}
    </div>
  );
}
