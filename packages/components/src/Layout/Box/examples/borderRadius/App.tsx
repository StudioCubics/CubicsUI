import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4} style={{ display: "flex", flexWrap: "wrap" }} g={4}>
      <Box bg="primary" p={4} br="md">
        Token
      </Box>
      <Box bg="primary" p={4} br={20}>
        Number (20px)
      </Box>
      <Box bg="primary" p={4} br="md 0">
        Mixed values
      </Box>
      <Box bg="primary" p={4} brtl="xl" brbr="xl">
        Single corners
      </Box>
      <Box bg="primary" py={4} px={16} br="pill">
        Pill
      </Box>
    </Box>
  );
}
