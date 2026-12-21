import { Flex, TextInput, type TextInputProps } from "@cubicsui/components";

const sizes: TextInputProps["size"][] = ["xs", "sm", "md", "lg", "xl"];

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      {sizes.map((s) => (
        <TextInput
          label={`${s}${s == "md" ? "(Default)" : ""}`}
          key={s}
          size={s}
        />
      ))}
    </Flex>
  );
}
