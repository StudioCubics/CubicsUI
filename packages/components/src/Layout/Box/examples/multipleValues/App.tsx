import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4} m={2}>
      <Box bg="primary" color="onPrimary" padding="4 8">
        Content
      </Box>
      <Box bg="secondary" color="onSecondary" margin="0 auto">
        Content
      </Box>
      <Box
        bg="tertiary"
        color="onTertiary"
        padding="calc(var(--gap-2) + 4px) 8"
      >
        Content
      </Box>
    </Box>
  );
}
