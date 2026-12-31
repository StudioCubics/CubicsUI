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
  const [currentTO, setCurrentTO] = useState(positions[0]);
  return (
    <Flex centerContent wrap={"wrap"} w={"full"} h={"full"} gap={3} p={3}>
      {positions.map((p) => (
        <Button
          key={p}
          popoverTarget="example_transformOrigin_poopover"
          onClick={() => setCurrentTO(p)}
        >
          Toggle popover from {p}
        </Button>
      ))}
      <Popover
        id="example_transformOrigin_poopover"
        transformOrigin={currentTO}
      >
        <Card centerContent>
          This will transform from {currentTO}
          {currentTO == "top center" && "(Default)"}
        </Card>
      </Popover>
    </Flex>
  );
}
