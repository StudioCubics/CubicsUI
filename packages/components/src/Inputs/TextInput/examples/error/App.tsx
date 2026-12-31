import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput
        label="Errored TextInput"
        error="Something is wrong with what you input"
      />
      <hr />
      <TextInput
        label="Errored TextInput with multiple errors"
        error={[
          "Should not contain any numbers or symbols",
          "Should be longer than 8 characters",
        ]}
      />
    </Flex>
  );
}
