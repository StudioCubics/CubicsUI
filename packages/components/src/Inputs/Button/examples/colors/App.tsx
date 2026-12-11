import { Button, type ButtonProps, Flex } from "@cubicsui/components";
import { toCapitalised } from "@cubicsui/utils";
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
    <Flex justify="space-between" p={3} gap={2}>
      {variants.map((v) => (
        <Flex direction="column" gap={1} key={v ?? "default"}>
          <h5>{toCapitalised(v ?? "default")} variant</h5>
          {colors.map((c) => (
            <Flex key={c ?? "default"} gap={1}>
              <Button variant={v} color={c}>
                {c ?? "default"}
              </Button>
            </Flex>
          ))}
        </Flex>
      ))}
    </Flex>
  );
}
