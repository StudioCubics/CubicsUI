"use client";

import { Button, Card, Flex, Popover, Select } from "@cubicsui/components";
import type { PositionString } from "@cubicsui/types";
import { useState } from "react";

const positions: PositionString[] = [
  "top center",
  "top left",
  "top right",
  "center center",
  "center left",
  "center right",
  "bottom center",
  "bottom left",
  "bottom right",
];
export default function App() {
  const [currentPA, setCurrentPA] = useState(positions[0]);
  return (
    <Flex centerContent wrap={"wrap"} w={"full"} h={"full"} gap={3} p={3}>
      {positions.map((p) => (
        <Button
          key={p}
          popoverTarget="example_positioning_poopover"
          onClick={() => setCurrentPA(p)}
        >
          Toggle {p} popover
        </Button>
      ))}
      <Popover id="example_positioning_poopover" positionArea={currentPA}>
        <Card centerContent>
          This will be on {currentPA}
          {currentPA == "bottom center" && "(Default)"}
        </Card>
      </Popover>
    </Flex>
  );
}
