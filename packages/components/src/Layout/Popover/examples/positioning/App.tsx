"use client";

import { Button, Card, Flex, Popover, Select } from "@cubicsui/components";
import type { PositionString } from "@cubicsui/types";
import { useState } from "react";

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
export default function App() {
  const [currentP, setCurrentP] = useState(positions[0]);
  const [currentTO, setCurrentTO] = useState(positions[0]);
  return (
    <Flex column w={"full"} gap={3} p={3}>
      <Select
        label={"Select transformOrigin"}
        onChange={(e) => setCurrentTO(e.target.value as PositionString)}
        value={currentTO}
        fullWidth
      >
        {positions.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </Select>
      <Flex centerContent w={"full"} h={"full"} wrap={"wrap"}>
        {positions.map((p) => (
          <Button
            key={p}
            popoverTarget="example_positioning_poopover"
            onClick={() => setCurrentP(p)}
          >
            Toggle {p} popover
          </Button>
        ))}
        <Popover
          id="example_positioning_poopover"
          transformOrigin={currentTO}
          positionArea={currentP}
        >
          <Card centerContent>This will be on {currentP}</Card>
        </Popover>
      </Flex>
    </Flex>
  );
}
