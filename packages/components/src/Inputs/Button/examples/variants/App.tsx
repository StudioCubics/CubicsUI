import { Button, type ButtonProps, Flex } from "@cubicsui/components";
import { toCapitalised } from "@cubicsui/utils";

const variants: ButtonProps["variant"][] = [
  undefined, // This is the default
  "outlined",
  "contained",
];
export default function App() {
  return (
    <Flex gap={3} p={3}>
      {variants.map((v) => (
        <Button key={v ?? "default"} variant={v}>
          {toCapitalised(v ?? "default")}
        </Button>
      ))}
    </Flex>
  );
}
