/**
 * Encodes a string for use inside a [Text Fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment/Text_fragments) directive (`#:~:text=`).
 * Extends `encodeURIComponent` by also escaping `-`, which it leaves alone but
 * the directive treats as a prefix/suffix marker (`prefix-,start,end,-suffix`).
 * `,` and `&` are other delimiters, and `encodeURIComponent` already escapes them.
 * @param s - Raw text to match on the page
 * @example
 * encodeTextFragment("server-side rendering"); // "server%2Dside%20rendering"
 */
export function encodeTextFragment(s: string): string {
  return encodeURIComponent(s).replace(/-/g, "%2D");
}
