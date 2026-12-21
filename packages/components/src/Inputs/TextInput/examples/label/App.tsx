import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput label="This is a really long label, a really really long label" />
      <hr />
      <TextInput placeholder="This is a really long label, how long you say? Really long." />
    </Flex>
  );
}
