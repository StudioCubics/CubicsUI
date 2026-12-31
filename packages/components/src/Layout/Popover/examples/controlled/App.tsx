"use client"; // Dont forget use client, thank you react!

import { Button, Card, Flex, Popover } from "@cubicsui/components";
import { useAnchorElement } from "@cubicsui/hooks";

export default function App() {
  const { open, anchorEl, handleClick, handleClose } = useAnchorElement();
  return (
    <Flex centerContent w={"full"} h={"full"}>
      <Button onClick={handleClick}>Toggle controlled Popover</Button>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        unmountOnExit
      >
        <Card centerContent>This has to be controlled with client hooks</Card>
      </Popover>
    </Flex>
  );
}
