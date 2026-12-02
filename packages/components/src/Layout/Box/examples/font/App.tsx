import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4}>
      <Box fs="h1" ff="h" fw="bold">
        Heading token
      </Box>
      <Box fs="body" ff="p">
        Body token
      </Box>
      <Box fs={20} fw={600}>
        20px, weight 600
      </Box>
      <Box fs="1.25rem" ff="c" fw="bold">
        Code font, 1.25rem
      </Box>
    </Box>
  );
}
