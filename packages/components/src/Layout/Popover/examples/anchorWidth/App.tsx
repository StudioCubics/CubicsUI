import { Button, Card, Flex, Popover } from "@cubicsui/components";

export default function App() {
  return (
    <Flex centerContent w={"full"} h={"full"}>
      <Button variant="outlined" popoverTarget="example_anchorWidth_poopover">
        Toggle anchorWidth Popover
      </Button>
      <Popover id="example_anchorWidth_poopover">
        <Card centerContent>
          This popover should be the width of the anchor
        </Card>
      </Popover>
    </Flex>
  );
}
