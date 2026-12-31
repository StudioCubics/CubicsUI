import {
  Button,
  Card,
  CardContent,
  Flex,
  List,
  ListItem,
} from "@cubicsui/components";
import { nestedItems } from "./nestedItems";

export default function App() {
  return (
    <Flex paddingTop={5} align="start" justify="center" h={"full"}>
      <Card fixedWidth="320px" elevation="high">
        <CardContent>
          <List>
            <ListItem type="header" renderLine>
              Account Settings
            </ListItem>
            <ListItem href={"#"}>Profile</ListItem>
            <ListItem href={"#"}>Security</ListItem>
            <ListItem href={"#"}>Notifications</ListItem>
            <ListItem
              type="collapsible"
              id="files"
              nodes={nestedItems("files")}
            >
              Files
            </ListItem>
          </List>
          <Button variant="contained" fullWidth>
            Log Out
          </Button>
        </CardContent>
      </Card>
    </Flex>
  );
}
