"use client";

import type { PolymorphicComponentType } from "@cubicsui/types";
import { cn } from "@cubicsui/utils";
import { Children, type ElementType, isValidElement } from "react";
import styles from "./Card.module.css";
import type { CardBaseProps, CardProps } from "./Card.types";
import { CardFooter } from "./CardFooter/CardFooter";

// CardBase.tsx
function CardBase<C extends ElementType = "div">(props: CardProps<C>) {
  const {
    as,
    className,
    variant,
    size,
    fullWidth,
    fullHeight,
    fullScreen,
    square,
    removeBg,
    disablePadding,
    centerContent,
    fixedWidth,
    fixedHeight,
    elevation,
    style,
    color,
    children,
    ...restProps
  } = props;
  const Component = (as || "div") as "div";

  // Split out the footer so it can render outside the opaque surface,
  // letting its backdrop-filter see through to whatever is behind the card.
  const childArray = Children.toArray(children);
  const footer = childArray.find(
    (child) =>
      isValidElement(child) &&
      (child.type === CardFooter ||
        (child.props as { "data-slot"?: string })["data-slot"] ===
          "card_footer"),
  );
  const rest = childArray.filter((child) => child !== footer);

  const componentProps = {
    className: cn(
      className,
      styles.root,
      fullWidth && styles.fullWidth,
      fullHeight && styles.fullHeight,
      fullScreen && styles.fullScreen,
      variant && styles[`variant_${variant}`],
      removeBg && styles.removeBg,
      centerContent && styles.centered,
    ),
    "data-color": color,
    "data-size": size,
    style: {
      width: fixedWidth,
      height: fixedHeight,
      ...style,
    },
    ...restProps,
  };
  if (footer)
    return (
      <Component {...componentProps}>
        <div
          className={cn(
            styles.surface,
            square && styles.square,
            disablePadding && styles.disablePadding,
            elevation && styles[`elevation_${elevation}`],
          )}
        >
          {rest}
        </div>
        {footer}
      </Component>
    );
  return (
    <Component
      {...componentProps}
      className={cn(
        componentProps.className,
        styles.surface,
        square && styles.square,
        disablePadding && styles.disablePadding,
        elevation && styles[`elevation_${elevation}`],
      )}
    >
      {rest}
    </Component>
  );
}

CardBase.displayName = "Card";

/**
 * A polymorphic Card component.
 *
 * By default it renders a `<Card>`, but any element can be used via the `as` prop:
 *
 * ```tsx
 * <Card as={GlassCard}>...</Card>
 * ```
 *
 */
export const Card = CardBase as PolymorphicComponentType<CardBaseProps, "div">;
