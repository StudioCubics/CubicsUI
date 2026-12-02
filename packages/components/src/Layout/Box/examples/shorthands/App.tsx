import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4} m={2}>
      {/* Same as padding: var(--gap-16) var(--gap-32) */}
      <Box bg={"primary"} py={16} px={32}>
        Content
      </Box>

      {/* Full name takes priority over the alias: padding is used */}
      <Box bg={"secondary"} padding={4} p={8}>
        Content
      </Box>
    </Box>
  );
}
