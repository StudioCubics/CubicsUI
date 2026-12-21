import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput
        label="Enter address"
        helperText="Make sure to use the format [city, state, country]"
      />
      <hr />
      <TextInput
        label="TextInput with multiple helper texts"
        helperText={["Make sure to use the format", "city, state, country"]}
      />
    </Flex>
  );
}
