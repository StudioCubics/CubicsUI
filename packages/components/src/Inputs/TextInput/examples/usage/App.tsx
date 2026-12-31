import { Flex, TextInput } from "@cubicsui/components";

export default function App() {
  return (
    <Flex gap={2} p={3}>
      <TextInput label={"First Name"} name={"firstName"} fullWidth />
      <TextInput label={"Last Name"} name={"lastName"} fullWidth />
    </Flex>
  );
}
