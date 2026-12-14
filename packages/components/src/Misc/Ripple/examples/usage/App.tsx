"use client";

import { Card, Flex, useRipple } from "@cubicsui/components";

export default function App() {
  const { createRipple, rippleElements } = useRipple();
  return (
    <Flex w={"full"} h={"full"} centerContent>
      <Card
        centerContent
        fixedWidth="20ch"
        fixedHeight="20ch"
        style={{ position: "relative", userSelect: "none" }}
        onClick={(e) => createRipple(e)}
        onTouchStart={(e) => createRipple(e)}
      >
        Click or touch to see ripple
        {rippleElements}
      </Card>
    </Flex>
  );
}
