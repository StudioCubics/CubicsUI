import { Button, type ButtonProps, Flex } from "@cubicsui/components";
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
    <Flex wrap="wrap" gap={4}>
      {variants.map((v) => (
        <Flex direction="column" gap={1} key={v ?? "default"}>
          <h5>{v ?? "default"}</h5>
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
