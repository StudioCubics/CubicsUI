import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput label="This textinput is required" required />
      <hr />
      <TextInput label="This is not required" />
    </Flex>
  );
}
