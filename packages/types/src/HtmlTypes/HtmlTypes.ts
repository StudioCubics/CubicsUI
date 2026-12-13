/** Value of any html attribute */
export type AttributeValue = string | number | boolean | undefined;

/** `data-*` key type */
export type DataAttributeName = `data-${string}`;

/** For the `data-*` attributes in an element */
export type DataAttributes = {
  [key: DataAttributeName]: AttributeValue;
};
/** ElementType but only for heading elements */
export type HeadingElementType = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
