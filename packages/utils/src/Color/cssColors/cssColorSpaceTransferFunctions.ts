/** Function that transforms a single numeric channel value. */
type ChannelTransformer = (a: number) => number;

/** Supported RGB transfer function identifiers. */
type TransferFunctionKey = "linear" | "srgb" | "a98" | "prophoto" | "rec2020";

/** Defines the decoding and encoding functions of an RGB transfer function. */
interface TransferCodec {
  decode: ChannelTransformer;
  encode: ChannelTransformer;
}
/** Applies a transfer function to the absolute magnitude of a value
 * while preserving its original sign. */
function signedFn(f: ChannelTransformer) {
  return (v: number): number => Math.sign(v) * f(Math.abs(v));
}

/**
 * Collection of RGB transfer functions for supported color spaces.
 *
 * Each entry provides decoding and encoding functions for converting
 * between gamma-encoded RGB and linear-light RGB values.
 */
export const cssColorSpaceTransferFunctions: Record<
  TransferFunctionKey,
  TransferCodec
> = {
  linear: {
    decode: (v: number) => v, // as is
    encode: (v: number) => v, // as is
  },
  srgb: {
    decode: signedFn((a) =>
      a <= 0.04045 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4,
    ), // Decoding: piecewise, linear segment + gamma 2.4
    encode: signedFn((a) =>
      a <= 0.0031308 ? a * 12.92 : 1.055 * a ** (1 / 2.4) - 0.055,
    ), // Encoding: piecewise, linear segment + reciprocal gamma
  },
  a98: {
    decode: signedFn((a) => a ** (563 / 256)), // Gamma 2.19921875
    encode: signedFn((a) => a ** (256 / 563)), // Reciprocal gamma 0.45470693
  },
  prophoto: {
    decode: signedFn((a) => (a < 16 / 512 ? a / 16 : a ** 1.8)), // Decoding: linear segment + gamma 1.8
    encode: signedFn((a) => (a >= 1 / 512 ? a ** (1 / 1.8) : 16 * a)), // Encoding: linear segment + reciprocal gamma
  },
  rec2020: {
    decode: signedFn((a) =>
      a < 0.018053968510807 * 4.5
        ? a / 4.5
        : ((a + 0.09929682680944) / 1.09929682680944) ** (1 / 0.45),
    ), // Decoding: linear segment + exponent 1 / 0.45 2.2222
    encode: signedFn((a) =>
      a < 0.018053968510807
        ? 4.5 * a
        : 1.09929682680944 * a ** 0.45 - 0.09929682680944,
    ), // Encoding: linear segment + exponent 0.45
  },
};
