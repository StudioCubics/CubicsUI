"use client";

import { useScrollIntoView } from "@cubicsui/hooks";
import { ChevronDownIcon } from "@cubicsui/icons";
import { cn, mergeEvents, mergeRefs } from "@cubicsui/utils";
import { isValidElement, type ReactElement, useRef, useState } from "react";
import { Button } from "../../../Inputs/Button/Button";
import { SearchHit } from "../SearchHit";
import type {
  SearchHitExpandableProps,
  SearchHitProps,
} from "../SearchHit.types";
import styles from "./SearchHitExpandable.module.css";

/** Makes the desc of the SearchHit be toggleable */
export function SearchHitExpandable<
  T extends object = object,
  H extends string = string,
>(props: SearchHitExpandableProps<T, H>): ReactElement | null {
  const {
    active,
    renderHit,
    ImgComponent,
    LinkComponent,
    hit,
    expandableHits = false,
    className,
    slotProps,
    ...rest
  } = props;
  const [expanded, setExpanded] = useState(false);
  const listItemRef = useRef<HTMLLIElement>(null);
  const scrollOnNextRender = useScrollIntoView(listItemRef, [expanded]);
  const obj = renderHit?.(hit, expanded);
  if (!obj) return null;
  if (isValidElement(obj)) return obj;
  const {
    slotProps: objSlotProps,
    desc,
    ref,
    ImgComponent: ObjImgComponent,
    LinkComponent: ObjLinkComponent,
    ...objRest
  } = obj;
  const commonProps: SearchHitProps<H> = {
    ref: mergeRefs(ref, listItemRef),
    ImgComponent: ObjImgComponent || ImgComponent,
    LinkComponent: ObjLinkComponent || LinkComponent,
    selected: active,
    ...objRest,
  };
  function handleToggle() {
    setExpanded(!expanded);
    scrollOnNextRender();
  }
  if (!expandableHits || !desc) return <SearchHit {...commonProps} />;
  return (
    <div
      {...rest}
      className={cn(className, styles.root, expanded && styles.expanded)}
    >
      <SearchHit
        {...commonProps}
        desc={desc}
        slotProps={{
          ...objSlotProps,
          surface: {
            ...objSlotProps?.surface,
            className: cn(objSlotProps?.surface?.className, styles.surface),
          },
          content: {
            ...objSlotProps?.content,
            className: cn(objSlotProps?.content?.className, styles.content),
          },
          desc: {
            ...objSlotProps?.desc,
            className: cn(objSlotProps?.desc?.className, styles.desc),
          },
        }}
      />
      <Button
        fullWidth
        size="xs"
        type="button"
        aria-label="Expand"
        tabIndex={-1}
        {...slotProps?.toggle}
        className={cn(slotProps?.toggle?.className, styles.toggle)}
        onClick={mergeEvents(slotProps?.toggle?.onClick, handleToggle)}
      >
        <ChevronDownIcon />
      </Button>
    </div>
  );
}
