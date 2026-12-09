/** Value of any html attribute */
export type AttributeValue = string | number | boolean | undefined;

/** data-* key type */
export type DataAttributeName = `data-${string}`;

/** For the data-* attributes in an element */
export type DataAttributes = {
  [key: DataAttributeName]: AttributeValue;
};
