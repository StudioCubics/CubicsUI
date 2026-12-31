import { Box } from "@cubicsui/components";

export default function App() {
  return (
    <Box p={4}>
      <Box bg="primary" color="onPrimary" w={200} h={50} p={2}>
        200 x 50
      </Box>
      <Box bg="secondary" color="onSecondary" w="50%" minh={50} p={2} mt={2}>
        50% wide
      </Box>
      <Box
        bg="tertiary"
        color="onTertiary"
        w="fit-content"
        maxw={300}
        p={2}
        mt={2}
      >
        Fits the content, 300px max
      </Box>
      <Box bg="error" color="onError" w="full" p={2} mt={2}>
        Fills the container
      </Box>
    </Box>
  );
}
