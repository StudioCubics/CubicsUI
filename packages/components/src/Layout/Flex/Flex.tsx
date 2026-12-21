import type { PolymorphicComponentType } from "@cubicsui/types";
import { cn } from "@cubicsui/utils";
import type { ElementType, ReactElement } from "react";
import { Box } from "../Box/Box";
import type { BoxProps } from "../Box/Box.types";
import styles from "./Flex.module.css";
import type { FlexBaseProps, FlexProps } from "./Flex.types";

function FlexBase<C extends ElementType = "div">(
  props: FlexProps<C>,
): ReactElement {
  const {
    style,
    className,
    column,
    inline,
    centerContent,
    justify,
    alignContent,
    alignSelf,
    align,
    order,
    flex,
    shrink,
    grow,
    basis,
    flow,
    direction,
    wrap,
    ...rest
  } = props as FlexProps<"div">;

  return (
    <Box
      {...(rest as BoxProps<"div">)}
      className={cn(
        className,
        styles.root,
        column && styles.column,
        inline && styles.inline,
        centerContent && styles.centerContent,
      )}
      style={{
        justifyContent: justify,
        alignSelf,
        alignContent,
        order,
        alignItems: align,
        flex,
        flexBasis: basis,
        flexGrow: grow,
        flexShrink: shrink,
        flexFlow: flow,
        flexDirection: direction,
        flexWrap: typeof wrap === "boolean" ? "wrap" : wrap,
        ...style,
      }}
    />
  );
}

FlexBase.displayName = "Flex";

export const Flex = FlexBase as PolymorphicComponentType<FlexBaseProps, "div">;
