"use client";

import { useId } from "@cubicsui/hooks";
import { cn, mergeRefs } from "@cubicsui/utils";
import { type ReactElement } from "react";
import { Card } from "../../Display/Card/Card";
import { List } from "../../Display/List/List";
import type { ListItemProps } from "../../Display/List/List.types";
import { ListItem } from "../../Display/List/ListItem/ListItem";
import { Popover } from "../../Layout/Popover/Popover";
import { InputField } from "../InputField/InputField";
import { extractInputFieldSharedProps } from "../InputField/InputField.utils";
import styles from "./ComboBox.module.css";
import type { ComboBoxProps } from "./ComboBox.types";
import { normalizeOptions } from "./ComboBox.utils";
import { ComboBoxChips } from "./ComboBoxChips";
import { useComboBox } from "./useComboBox";

// TODO add overriding chips and options react nodes also add prop to handle if the items sorting should change or filtered as it currently is.
// TODO Cleanup this garbage
export function ComboBox<T, Multiple extends boolean = false>(
  props: ComboBoxProps<T, Multiple>,
): ReactElement {
  const {
    inputFieldSharedProps,
    slotProps = {},

    id,
    className,
    onTouchStart,
    onClick,
    value,
    defaultValue,
    onChange,
    multiple,
    options: _options = [],
    limitSelections,
    freeSolo,
    disabled,
    name,
    chipSeparator,
    ...inputProps
  } = extractInputFieldSharedProps(props);

  const {
    error,
    helperText,
    beforeSurface,
    startAdornment,
    size,
    disablePadding,
  } = inputFieldSharedProps;

  const inputId = useId(id);
  const descriptionId =
    error || helperText ? `${inputId}-description` : undefined;
  const options = normalizeOptions(_options);

  const {
    inputValue,
    popoverActive,
    setPopoverActive,
    inputRef,
    selected,
    activeIndex,
    getOptionKey,
    handleSelect,
    removeChip,
    handleInputChange,
    filterOptions,
    filterSelectableOptions,
    handleKeyDown,
  } = useComboBox({
    value,
    defaultValue,
    onChange,
    multiple,
    freeSolo,
    limitSelections,
    chipSeparator,
    options,
  });

  const selectableOptions = filterSelectableOptions();
  // icon of the currently selected option, shown next to inputValue when not multiple
  const selectedIcon = (() => {
    if (multiple || selected.length === 0) return undefined;
    const opt = options.find(
      (o) =>
        (o.type === "item" || o.type === undefined) &&
        getOptionKey(o) === selected[0],
    );
    return opt && opt.type !== "separator" && opt.type !== "header"
      ? opt.icon
      : undefined;
  })();
  const listItemKeys = new WeakMap<ListItemProps, string>();

  const optionsToListItem: ListItemProps[] = options.map(
    (o, index): ListItemProps => {
      let props: ListItemProps;
      let key: string;
      switch (o.type) {
        case "header":
          key = `header-${index}`;
          props = { ...o, type: "header", children: o.label };
          break;
        case "separator":
          key = `separator-${index}`;
          props = { ...o, type: "separator" };
          break;
        case "item":
        case undefined: {
          key = `item-${String(getOptionKey(o))}`;
          const selectableIndex = selectableOptions.indexOf(o);
          // strip option-only fields so they don't leak into the <li/> props
          const { value: _value, label: _label, ...itemRest } = o;
          props = {
            ...itemRest,
            type: "item",
            icon: o.icon,
            disabled: o.disabled,
            selected: o.selected ?? selected.includes(getOptionKey(o)),
            className: cn(
              o.className,
              selectableIndex >= 0 &&
                selectableIndex === activeIndex &&
                styles.activeOption,
            ),
            onClick: (e) => {
              o.onClick?.(e);
              handleSelect(o, inputId);
            },
            children: o.label,
          };
          break;
        }
      }
      listItemKeys.set(props, key);
      return props;
    },
  );

  return (
    <InputField
      {...inputFieldSharedProps}
      inputId={inputId}
      descriptionId={descriptionId}
      slotProps={slotProps}
      beforeSurface={
        <>
          {beforeSurface}
          {multiple && !!selected.length && (
            <ComboBoxChips
              name={name}
              size={size}
              selected={selected}
              options={options}
              getOptionKey={getOptionKey}
              removeChip={removeChip}
            />
          )}
        </>
      }
      startAdornment={
        <>
          {startAdornment}
          {!multiple && selectedIcon}
        </>
      }
    >
      {({ createRipple }) => {
        return (
          <div
            className={cn(
              styles.container,
              disablePadding && styles.disablePadding,
            )}
          >
            <button
              className={cn(
                styles.popoverTrigger,
                popoverActive && styles.popoverActive,
              )}
              type="button"
              // popoverTarget={`popover-${inputId}`}
              disabled={disabled}
              onClick={(e) => {
                createRipple(e);
                setPopoverActive(!popoverActive);
                inputRef.current?.focus();
                inputRef.current?.select();
              }}
              onFocus={() => {
                inputRef.current?.focus();
                inputRef.current?.select();
              }}
            ></button>

            <input
              {...inputProps}
              ref={mergeRefs(inputRef)}
              disabled={disabled}
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, inputId)}
              name={!multiple ? name : undefined}
              id={inputId}
              className={cn(className, styles.input)}
            />
            <Popover
              anchorWidth
              onClose={() => setPopoverActive(false)}
              open={popoverActive}
              anchorEl={inputRef.current}
            >
              <Card>
                <List>
                  {filterOptions(optionsToListItem).map((otli) => (
                    <ListItem
                      {...(otli as ListItemProps)}
                      key={listItemKeys.get(otli as ListItemProps)}
                    />
                  ))}
                </List>
              </Card>
            </Popover>
          </div>
        );
      }}
    </InputField>
  );
}
