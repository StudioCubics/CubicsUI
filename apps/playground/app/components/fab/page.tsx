"use client";

import {
  Button,
  Fab,
  List,
  ListItem,
  PageLayout,
  Select,
} from "@cubicsui/components";
import { XIcon } from "@cubicsui/icons";
import type { PositionStringCorner } from "@cubicsui/types";
import { type ReactElement, useRef, useState } from "react";

const CORNERS: PositionStringCorner[] = [
  "top left",
  "top right",
  "bottom left",
  "bottom right",
];

interface FabItem {
  id: number;
  position?: PositionStringCorner;
}

function Counter(props: { label: number }): ReactElement {
  const [count, setCount] = useState(0);
  return (
    <Button variant="contained" onClick={() => setCount((c) => c + 1)}>
      #{props.label}: {count}
    </Button>
  );
}

export default function Page(): ReactElement {
  const [items, setItems] = useState<FabItem[]>([]);
  const currId = useRef(0);

  function add(position?: PositionStringCorner) {
    const id = currId.current++;
    return setItems((prev) => [...prev, { id, position }]);
  }

  function remove(id: number) {
    return setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function move(id: number, position?: PositionStringCorner) {
    return setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, position } : i)),
    );
  }

  return (
    <PageLayout title={<code>{"<Fab/>"}</code>}>
      <div className={"row"}>
        <Button onClick={() => add()}>Add (default position)</Button>
        {CORNERS.map((c) => (
          <Button key={c} onClick={() => add(c)}>
            Add {c}
          </Button>
        ))}
        <Button
          onClick={() => {
            setItems([]);
            currId.current = 0;
          }}
          disabled={!items.length}
        >
          Remove all
        </Button>
      </div>

      <List>
        {items.map((item) => (
          <ListItem icon={`#${item.id}`} key={item.id}>
            <Select
              value={item.position ?? ""}
              onChange={(e) =>
                move(
                  item.id,
                  (e.target.value || undefined) as FabItem["position"],
                )
              }
              disablePadding
              endAdornment={
                <Button size="sm" icon onClick={() => remove(item.id)}>
                  <XIcon />
                </Button>
              }
            >
              <option value="">default</option>
              {CORNERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </ListItem>
        ))}
      </List>

      {items.map((item) => (
        <Fab key={item.id} position={item.position}>
          <Counter label={item.id} />
        </Fab>
      ))}
    </PageLayout>
  );
}
