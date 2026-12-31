import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4} m={2}>
      <Box bg="primaryContainer" p={2} style={{ display: "flex" }} g={4}>
        <Box bg="primary" p={2}>
          One
        </Box>
        <Box bg="primary" p={2}>
          Two
        </Box>
      </Box>

      <Box
        bg="secondaryContainer"
        p={2}
        style={{ display: "grid" }}
        gx={8}
        gy={2}
      >
        <Box bg="secondary" p={2}>
          One
        </Box>
        <Box bg="secondary" p={2}>
          Two
        </Box>
      </Box>
    </Box>
  );
}
