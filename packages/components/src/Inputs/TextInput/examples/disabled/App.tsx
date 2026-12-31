import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput label="Disabled TextInput" disabled />
      <hr />
      <TextInput
        label="Disabled TextInput with default value"
        defaultValue={"This is disabled"}
        disabled
      />
    </Flex>
  );
}
