import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4}>
      <Box bg="primaryContainer" color="onPrimaryContainer" p={2}>
        Color tokens
      </Box>
      <Box bg="#ffeedd" color="rebeccapurple" p={2} mt={2}>
        Plain CSS values
      </Box>
      <Box bg="linear-gradient(red, blue)" color="white" p={2} mt={2}>
        Gradient
      </Box>
    </Box>
  );
}
