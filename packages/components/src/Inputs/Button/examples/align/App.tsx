import { Button, type ButtonProps, Flex } from "@cubicsui/components";
import { toCapitalised } from "@cubicsui/utils";

const align: ButtonProps["align"][] = [
  undefined, // center is the default
  "left",
  "right",
];
export default function App() {
  return (
    <Flex column gap={3} p={3}>
      {align.map((a) => (
        <Button
          fullWidth
          variant="outlined"
          key={a ?? "center (default)"}
          align={a}
        >
          {toCapitalised(a ?? "center (default)")}
        </Button>
      ))}
    </Flex>
  );
}
