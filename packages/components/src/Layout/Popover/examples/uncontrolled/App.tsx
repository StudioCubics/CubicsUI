import { Button, Card, Flex, Popover } from "@cubicsui/components";

export default function App() {
  return (
    <Flex centerContent w={"full"} h={"full"}>
      <Button popoverTarget="example_uncontrolled_poopover">
        Toggle uncontrolled Popover
      </Button>
      <Popover id="example_uncontrolled_poopover">
        <Card centerContent>This can be used in SSR!</Card>
      </Popover>
    </Flex>
  );
}
