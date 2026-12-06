import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4} m={2}>
      <Box bg={"surface"} px={3} py={3}>
        {/* margin-top: calc(-1 * var(--gap-4)) */}
        <Box bg="primary" color="onPrimary" mt={-4}>
          Content with negative margin top
        </Box>
        {/* padding-left: calc(-1 * var(--gap-4)) */}
        <Box bg="secondary" color="onSecondary" pl={-4}>
          Content with negative padding left, This is invalid
        </Box>
      </Box>
    </Box>
  );
}
