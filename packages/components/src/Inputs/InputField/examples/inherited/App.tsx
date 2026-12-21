import { Button, Flex, TextInput } from "@cubicsui/components";
import { CubicsUIFavicon as CUIF } from "@cubicsui/icons";

export default function App() {
  return (
    <Flex column gap={2} p={3}>
      <TextInput label="TextInput with fullWidth" fullWidth />
      <hr />
      <TextInput
        disablePadding
        label="Without icon is not supposed to be used"
      />
      <TextInput
        label="Normal Icon Without disable padding"
        startAdornment={<CUIF />}
      />
      <TextInput
        label="Button Icon Without disable padding"
        startAdornment={
          <Button icon>
            <CUIF />
          </Button>
        }
      />
      <TextInput
        disablePadding
        label="Button Start Icon with disable padding"
        startAdornment={
          <Button icon>
            <CUIF />
          </Button>
        }
      />
      <TextInput
        disablePadding
        label="Button End Icon with disable padding"
        endAdornment={
          <Button variant="outlined" icon>
            <CUIF />
          </Button>
        }
      />
      <TextInput
        disablePadding
        label="Button Both Icons with disable padding"
        startAdornment={
          <Button variant="contained" icon>
            <CUIF />
          </Button>
        }
        endAdornment={
          <Button variant="contained" icon>
            <CUIF />
          </Button>
        }
      />
    </Flex>
  );
}
