import { Button, Card, Flex, Popover } from "@cubicsui/components";
import type { PositionString } from "@cubicsui/types";

export default function App() {
  const positions: PositionString[] = [
    "bottom center",
    "bottom left",
    "bottom right",
    "center center",
    "center left",
    "center right",
    "top center",
    "top left",
    "top right",
  ];
  return (
    <Flex centerContent w={"full"} h={"full"}>
      <Button popoverTarget="example_positioning_poopover">
        Toggle uncontrolled Popover
      </Button>
      {positions.map((p) => (
        <Popover
          key={p}
          id="example_positioning_poopover"
          positionArea="top right"
        >
          <Card centerContent>This will be on top right</Card>
        </Popover>
      ))}
    </Flex>
  );
}
