import type { PolymorphicComponentType } from "@cubicsui/types";
import type { ElementType } from "react";
import type { BoxBaseProps, BoxProps } from "./Box.types";
import { extractStyleProps } from "./Box.utils";

function BoxBase<C extends ElementType = "div">(props: BoxProps<C>) {
  const { as, style, ...spacingAndRest } = props as BoxProps<"div">;
  const Component = as || "div";
  const { styleProps, rest } = extractStyleProps(spacingAndRest);

  return <Component style={{ ...styleProps, ...style }} {...rest} />;
}

BoxBase.displayName = "Box";
export const Box = BoxBase as PolymorphicComponentType<BoxBaseProps, "div">;
