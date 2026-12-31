import type { ListItemProps } from "@cubicsui/components";

export const nestedItems = (id: string): ListItemProps[] => {
  return [
    { children: "File item one" },
    {
      type: "collapsible",
      id: `${id}-File-2`,
      children: "File item two",
      nodes: [
        {
          children: "File item two one",
        },
        {
          type: "separator",
        },
        {
          children: "File item two two",
        },
        {
          type: "collapsible",
          id: `${id}-File-2-3`,
          children: "File item two three",
          defaultCollapsed: true,
          nodes: [
            {
              children: "File item two three one",
            },
            {
              type: "header",
              children: "Header with line",
              renderLine: true,
            },
            {
              children: "File item two three two",
            },
          ],
        },
      ],
    },
    { type: "separator" },
    {
      children: "File item three",
      disabled: true,
    },
  ] as ListItemProps[];
};
