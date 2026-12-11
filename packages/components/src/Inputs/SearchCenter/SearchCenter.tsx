"use client";

import { useTextHighlight } from "@cubicsui/hooks";
import { SearchIcon, SpinnerIcon } from "@cubicsui/icons";
import { cn, mergeEvents } from "@cubicsui/utils";
import { type ReactElement } from "react";
import { Card } from "../../Display/Card/Card";
import { CardContent } from "../../Display/Card/CardContent/CardContent";
import { CardHeader } from "../../Display/Card/CardHeader/CardHeader";
import { List } from "../../Display/List/List";
import { SearchHitExpandable } from "../../Display/SearchHit/SearchHitExpandable/SearchHitExpandable";
import { Dialog } from "../../Layout/Dialog/Dialog";
import { VoidText } from "../../Typography/VoidText/VoidText";
import { CloseButton } from "../CloseButton/CloseButton";
import { Pressable } from "../Pressable/Pressable";
import { TextInput } from "../TextInput/TextInput";
import styles from "./SearchCenter.module.css";
import type { SearchCenterProps } from "./SearchCenter.types";
import { useSearchCenter } from "./useSearchCenter";

export function SearchCenter<
  T extends object = object,
  H extends string = string,
>(props: SearchCenterProps<T, H>): ReactElement {
  const {
    hits,
    loading,
    error,
    trigger,
    contentIdle,
    contentEmpty,
    size = "sm",
    startAdornment,
    fullWidth = true,
    shortcutKey,
    expandableHits,
    slotProps = {},
    renderHit,
    onDialogOpen,
    onDialogClose,
    onNavigate = (href) => window.location.assign(href),
    onKeyDown,
    ImgComponent = "img",
    LinkComponent = "a",
    ...rest
  } = props;

  const {
    open,
    query,
    noHits,
    listRef,
    activeIndex,
    handleDialogOpen,
    handleDialogClose,
    handleInternalQuery,
    handleInputBlur,
    handleHitClick,
    handleKeyDown,
  } = useSearchCenter({ ...props, onNavigate });

  useTextHighlight(listRef, query);

  return (
    <>
      <Pressable
        {...slotProps.trigger}
        className={cn(slotProps.trigger?.className, styles.trigger)}
        onClick={mergeEvents(slotProps.trigger?.onClick, handleDialogOpen)}
      >
        {trigger}
      </Pressable>
      <Dialog
        modal
        {...slotProps.dialog}
        open={open}
        onClose={mergeEvents(slotProps.dialog?.onClose, handleDialogClose)}
        className={cn(slotProps.dialog?.className, styles.dialog)}
      >
        <Card removeBg size="xs" className={cn(styles.dialogCard)}>
          <CardHeader
            title={
              <TextInput
                autoFocus={open}
                size={"md"}
                {...rest}
                type="search"
                error={error}
                fullWidth={fullWidth}
                startAdornment={
                  <>
                    {startAdornment}{" "}
                    {loading ? <SpinnerIcon /> : <SearchIcon />}
                  </>
                }
                onChange={handleInternalQuery}
                onBlur={handleInputBlur}
                onKeyDown={handleKeyDown}
              />
            }
            actions={<CloseButton relative onClick={handleDialogClose} />}
          />
          <CardContent>
            <Card removeBg size="xs">
              {noHits && !query && contentIdle}
              {noHits &&
                !!query &&
                !loading &&
                (typeof contentEmpty === "function"
                  ? contentEmpty(query)
                  : contentEmpty && (
                      <VoidText
                        title={`No results for "${query}"`}
                        subtitle="Try a different keyword or check the spelling."
                        role="status"
                        aria-live="polite"
                      />
                    ))}
              {hits.length > 0 && (
                <List
                  renderGlider
                  ref={listRef}
                  size={"lg"}
                  LinkComponent={LinkComponent}
                  onClickCapture={handleHitClick}
                >
                  {hits.map((h, i) => {
                    const key =
                      "id" in h &&
                      (typeof h.id === "string" || typeof h.id === "number")
                        ? h.id
                        : i;
                    return (
                      <SearchHitExpandable
                        key={key}
                        hit={h}
                        active={i === activeIndex}
                        renderHit={renderHit}
                        expandableHits={expandableHits}
                        ImgComponent={ImgComponent}
                        LinkComponent={LinkComponent}
                      />
                    );
                  })}
                </List>
              )}
            </Card>
          </CardContent>
        </Card>
      </Dialog>
    </>
  );
}
