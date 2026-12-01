import { Button, type ButtonProps } from "@cubicsui/components";
export default function App() {
  return (
    <div>
      <h5>Start Icon</h5>
      <Button startIcon={"🌈"}>Button with StartIcon</Button>
      <h5>End Icon</h5>
      <Button endIcon={"🌙"}>Button with EndIcon</Button>
      <h5>Both</h5>
      <Button startIcon={"🌈"} endIcon={"🌙"}>
        Button with both icons
      </Button>
      <h5>Button as an icon button</h5>
      <Button icon>🌈</Button>
    </div>
  );
}
