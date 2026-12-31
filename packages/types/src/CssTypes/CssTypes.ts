/** A CSS custom property name, e.g. `--gap` */
export type CssVarName = `--${string}`;
/** A `var()` reference to a CSS custom property, e.g. `var(--gap-1)` */
export type CssVar = `var(${CssVarName})`;
/** `calc()`: basic arithmetic */
export type CssCalc = `calc(${string})`;

/** Comparison functions: `min()`, `max()`, `clamp()` */
export type CssMin = `min(${string})`;
export type CssMax = `max(${string})`;
export type CssClamp = `clamp(${string})`;
export type CssComparisonFunction = CssMin | CssMax | CssClamp;

/** Stepped value functions: `round()`, `mod()`, `rem()` */
export type CssSteppedValueFunction =
  | `round(${string})`
  | `mod(${string})`
  | `rem(${string})`;

/** Trigonometric functions: `sin()`, `cos()`, `tan()`, `asin()`, `acos()`, `atan()`, `atan2()` */
export type CssTrigonometricFunction =
  | `${"" | "a"}${"sin" | "cos" | "tan"}(${string})`
  | `atan2(${string})`;

/** Exponential functions: `pow()`, `sqrt()`, `hypot()`, `log()`, `exp()` */
export type CssExponentialFunction =
  | `pow(${string})`
  | `sqrt(${string})`
  | `hypot(${string})`
  | `log(${string})`
  | `exp(${string})`;

/** Sign related functions: `abs()`, `sign()` */
export type CssSignFunction = `abs(${string})` | `sign(${string})`;

/** Every CSS math function */
export type CssMathFunction =
  | CssCalc
  | CssComparisonFunction
  | CssSteppedValueFunction
  | CssTrigonometricFunction
  | CssExponentialFunction
  | CssSignFunction;

/** Substitution functions, resolved from outside the declaration: `var()`, `env()`, `attr()` */
export type CssSubstitutionFunction =
  | CssVar
  | `env(${string})`
  | `attr(${string})`;

/** Any function that resolves to a value, math or substitution */
export type CssFunctionValue = CssMathFunction | CssSubstitutionFunction;

/** Absolute font size keyword, e.g. `small`, `x-large`, `medium` */
export type CssAbsoluteSize =
  | `${"x-" | "xx-" | "xxx-" | ""}${"small" | "large"}`
  | "medium";

/** Keywords accepted by every CSS property */
export type CssWideKeyword =
  | "inherit"
  | "initial"
  | "revert"
  | "revert-layer"
  | "unset";

/** Values accepted by `mix-blend-mode` and `background-blend-mode` */
export type CssBlendMode =
  | "normal"
  | "darken"
  | "multiply"
  | "color-burn"
  | "lighten"
  | "screen"
  | "color-dodge"
  | "overlay"
  | "soft-light"
  | "hard-light"
  | "difference"
  | "exclusion"
  | "hue"
  | "saturation"
  | "color"
  | "luminosity";

/** Font size keyword relative to the parent's size */
export type CssRelativeSize = "smaller" | "larger";

/** A CSS `url()` value */
export type CssUrl = `url(${string})`;

/** Units relative to the element's font (`em`, `ch`, `lh`, ...) */
export type CssFontRelativeLengthUnits =
  | "cap"
  | "ch"
  | "em"
  | "ex"
  | "ic"
  | "lh";

/** Units relative to the root element's font (`rem`, `rch`, `rlh`, ...) */
export type CssRootFontRelativeLengthUnits = `r${CssFontRelativeLengthUnits}`;

/** Units relative to the viewport (`vh`, `vw`, `vmin`, ...) */
export type CssViewportRelativeLengthUnits =
  | "vh"
  | "vw"
  | "vmax"
  | "vmin"
  | "vb"
  | "vi";

/** Units relative to the small viewport (`svh`, `svw`, ...) */
export type CssSmallViewportRelativeLengthUnits =
  `s${CssViewportRelativeLengthUnits}`;

/** Units relative to the large viewport (`lvh`, `lvw`, ...) */
export type CssLargeViewportRelativeLengthUnits =
  `l${CssViewportRelativeLengthUnits}`;

/** Units relative to the dynamic viewport (`dvh`, `dvw`, ...) */
export type CssDynamicViewportRelativeLengthUnits =
  `d${CssViewportRelativeLengthUnits}`;

/** Units relative to a query container (`cqw`, `cqh`, ...) */
export type CssContainerQueryRelativeLengthUnits =
  | "cqw"
  | "cqh"
  | "cqi"
  | "cqb"
  | "cqmin"
  | "cqmax";

/** All units that depend on font, viewport or container size */
export type CssRelativeLengthUnits =
  | CssFontRelativeLengthUnits
  | CssRootFontRelativeLengthUnits
  | CssViewportRelativeLengthUnits
  | CssSmallViewportRelativeLengthUnits
  | CssLargeViewportRelativeLengthUnits
  | CssDynamicViewportRelativeLengthUnits
  | CssContainerQueryRelativeLengthUnits;

/** Fixed physical units (`px`, `cm`, `in`, ...) */
export type CssAbsoluteLengthUnits =
  | "px"
  | "cm"
  | "mm"
  | "Q"
  | "in"
  | "pc"
  | "pt";

/** A number with a relative or absolute length unit, or a percentage, e.g. `1.5rem` */
export type CssLength =
  | `${number}${CssRelativeLengthUnits}`
  | `${number}${CssAbsoluteLengthUnits}`
  | `${number}%`;

/** A percentage, e.g. `50%` */
export type CssPercentage = `${number}%`;

/** The `linear` easing keyword or a `linear()` function with stops */
export type CssLinearEasingFunction =
  | "linear"
  | `linear(${number} ${CssPercentage | ""}, ${number} ${CssPercentage | ""})`;

/** Cubic bezier easing keywords or a `cubic-bezier()` function */
export type CssCubicBezierEasingFunction =
  | "ease"
  | "ease-in"
  | "ease-out"
  | "ease-in-out"
  | `cubic-bezier(${number}, ${number}, ${number}, ${number})`;

/** Jump position used by `step()` */
export type CssStepEasingFunctionStepPosition =
  | "jump-start"
  | "jump-end"
  | "jump-none"
  | "jump-both"
  | "start"
  | "end";

/** Step easing keywords or a `step()` function */
export type CssStepEasingFunction =
  | "step-start"
  | "step-end"
  | `step(${number}, ${CssStepEasingFunctionStepPosition})`;

/** Any CSS easing function (linear, cubic bezier or step) */
export type CssEasingFunction =
  | CssLinearEasingFunction
  | CssCubicBezierEasingFunction
  | CssStepEasingFunction;

/** Every color space CSS can serialize to (color(), color-mix() and the color functions) */
export type CssColorSpace =
  | "srgb"
  | "srgb-linear"
  | "display-p3"
  | "display-p3-linear"
  | "a98-rgb"
  | "prophoto-rgb"
  | "rec2020"
  | "xyz"
  | "xyz-d50"
  | "xyz-d65"
  | "rgb" // legacy rgb() function
  | "hsl"
  | "hwb"
  | "lab"
  | "lch"
  | "oklab"
  | "oklch";

/** Special color keywords: the inherited text color and fully transparent */
export type CssSystemColor = "currentcolor" | "transparent";

/** Hex color string */
// Hex: #rgb, #rgba, #rrggbb, #rrggbbaa (shape only; hex digits aren't validated)
export type CssHexColor = `#${string}`;

// Legacy comma syntax and modern space/slash syntax
/** Alpha channel as a percentage or a 0-1 number */
type CssAlpha = CssPercentage | number;
/** Color channel as a 0-255 number or a percentage */
type CssChannel = number | CssPercentage;

export type CssColorFunctionName =
  | "rgb"
  | "rgba"
  | "hsl"
  | "hsla"
  | "hwb"
  | "lab"
  | "lch"
  | "oklab"
  | "oklch"
  | "color";
/** `rgb()` / `rgba()` color, in legacy comma or modern space/slash syntax */
export type CssRgbColor =
  | `rgb(${CssChannel}, ${CssChannel}, ${CssChannel})`
  | `rgba(${CssChannel}, ${CssChannel}, ${CssChannel}, ${CssAlpha})`
  | `rgb(${CssChannel} ${CssChannel} ${CssChannel})`
  | `rgb(${CssChannel} ${CssChannel} ${CssChannel} / ${CssAlpha})`;

/** An angle, unitless or in `deg`, `grad`, `rad` or `turn` */
type CssAngle = `${number}${"deg" | "grad" | "rad" | "turn" | ""}`;

/** `hsl()` / `hsla()` color, in legacy comma or modern space/slash syntax */
export type CssHslColor =
  | `hsl(${CssAngle}, ${CssPercentage}, ${CssPercentage})`
  | `hsla(${CssAngle}, ${CssPercentage}, ${CssPercentage}, ${CssAlpha})`
  | `hsl(${CssAngle} ${CssPercentage} ${CssPercentage})`
  | `hsl(${CssAngle} ${CssPercentage} ${CssPercentage} / ${CssAlpha})`;

/** `hwb()` color (hue, whiteness, blackness) with optional alpha */
export type CssHwbColor =
  | `hwb(${CssAngle} ${CssPercentage} ${CssPercentage})`
  | `hwb(${CssAngle} ${CssPercentage} ${CssPercentage} / ${CssAlpha})`;

/** `lab()` or `oklab()` color with optional alpha */
export type CssLabColor =
  | `lab(${CssPercentage | number} ${number} ${number})`
  | `lab(${CssPercentage | number} ${number} ${number} / ${CssAlpha})`
  | `oklab(${CssPercentage | number} ${number} ${number})`
  | `oklab(${CssPercentage | number} ${number} ${number} / ${CssAlpha})`;

/** `lch()` or `oklch()` color with optional alpha */
export type CssLchColor =
  | `lch(${CssPercentage | number} ${number} ${CssAngle})`
  | `lch(${CssPercentage | number} ${number} ${CssAngle} / ${CssAlpha})`
  | `oklch(${CssPercentage | number} ${number} ${CssAngle})`
  | `oklch(${CssPercentage | number} ${number} ${CssAngle} / ${CssAlpha})`;

/** Color functions that aren't validated beyond their name: `color()`, `color-mix()`, `light-dark()` */
export type CssColorFunctionString =
  | `color(${string})`
  | `color-mix(${string})`
  | `light-dark(${string})`;
/** All CSS named colors, e.g. `rebeccapurple` */
export type CssNamedColor =
  | "black"
  | "silver"
  | "gray"
  | "white"
  | "maroon"
  | "red"
  | "purple"
  | "fuchsia"
  | "green"
  | "lime"
  | "olive"
  | "yellow"
  | "navy"
  | "blue"
  | "teal"
  | "aqua"
  | "orange"
  | "aliceblue"
  | "antiquewhite"
  | "aquamarine"
  | "azure"
  | "beige"
  | "bisque"
  | "blanchedalmond"
  | "blueviolet"
  | "brown"
  | "burlywood"
  | "cadetblue"
  | "chartreuse"
  | "chocolate"
  | "coral"
  | "cornflowerblue"
  | "cornsilk"
  | "crimson"
  | "cyan"
  | "darkblue"
  | "darkcyan"
  | "darkgoldenrod"
  | "darkgray"
  | "darkgreen"
  | "darkgrey"
  | "darkkhaki"
  | "darkmagenta"
  | "darkolivegreen"
  | "darkorange"
  | "darkorchid"
  | "darkred"
  | "darksalmon"
  | "darkseagreen"
  | "darkslateblue"
  | "darkslategray"
  | "darkslategrey"
  | "darkturquoise"
  | "darkviolet"
  | "deeppink"
  | "deepskyblue"
  | "dimgray"
  | "dimgrey"
  | "dodgerblue"
  | "firebrick"
  | "floralwhite"
  | "forestgreen"
  | "gainsboro"
  | "ghostwhite"
  | "gold"
  | "goldenrod"
  | "greenyellow"
  | "grey"
  | "honeydew"
  | "hotpink"
  | "indianred"
  | "indigo"
  | "ivory"
  | "khaki"
  | "lavender"
  | "lavenderblush"
  | "lawngreen"
  | "lemonchiffon"
  | "lightblue"
  | "lightcoral"
  | "lightcyan"
  | "lightgoldenrodyellow"
  | "lightgray"
  | "lightgreen"
  | "lightgrey"
  | "lightpink"
  | "lightsalmon"
  | "lightseagreen"
  | "lightskyblue"
  | "lightslategray"
  | "lightslategrey"
  | "lightsteelblue"
  | "lightyellow"
  | "limegreen"
  | "linen"
  | "magenta"
  | "mediumaquamarine"
  | "mediumblue"
  | "mediumorchid"
  | "mediumpurple"
  | "mediumseagreen"
  | "mediumslateblue"
  | "mediumspringgreen"
  | "mediumturquoise"
  | "mediumvioletred"
  | "midnightblue"
  | "mintcream"
  | "mistyrose"
  | "moccasin"
  | "navajowhite"
  | "oldlace"
  | "olivedrab"
  | "orangered"
  | "orchid"
  | "palegoldenrod"
  | "palegreen"
  | "paleturquoise"
  | "palevioletred"
  | "papayawhip"
  | "peachpuff"
  | "peru"
  | "pink"
  | "plum"
  | "powderblue"
  | "rebeccapurple"
  | "rosybrown"
  | "royalblue"
  | "saddlebrown"
  | "salmon"
  | "sandybrown"
  | "seagreen"
  | "seashell"
  | "sienna"
  | "skyblue"
  | "slateblue"
  | "slategray"
  | "slategrey"
  | "snow"
  | "springgreen"
  | "steelblue"
  | "tan"
  | "thistle"
  | "tomato"
  | "turquoise"
  | "violet"
  | "wheat"
  | "whitesmoke"
  | "yellowgreen";

/** Any CSS color value */
export type CssColor =
  | CssNamedColor
  | CssSystemColor
  | CssHexColor
  | CssRgbColor
  | CssHslColor
  | CssHwbColor
  | CssLabColor
  | CssLchColor
  | CssColorFunctionName
  | CssVar;

/** `background-attachment` keyword, e.g. `fixed` */
export type CssBackgroundAttachment = "scroll" | "fixed" | "local";

/** `<visual-box>`, used by `background-clip` and `background-origin`, e.g. `content-box` */
export type CssVisualBox = "border-box" | "padding-box" | "content-box";

/** A CSS gradient function, e.g. `linear-gradient(red, blue)` */
export type CssGradient =
  `${"" | "repeating-"}${"linear" | "radial" | "conic"}-gradient(${string})`;

/** `<bg-image>`: `none`, a `url()`, a gradient, `image-set()` or a `var()` reference */
export type CssBgImage =
  | "none"
  | CssUrl
  | CssGradient
  | `image-set(${string})`
  | CssVar;

/** A single `<bg-position>` component: a keyword, a length, a percentage or a function */
export type CssBgPositionComponent =
  | "left"
  | "right"
  | "top"
  | "bottom"
  | "center"
  | CssLength
  | CssVar
  | CssCalc
  | CssMax
  | CssMin
  | CssClamp
  | 0;

/** A loose `<bg-position>` component, allows any string */
export type CssBgPositionComponentLoose =
  | CssBgPositionComponent
  | string
  | CssVar
  | CssCalc
  | CssMax
  | CssMin
  | CssClamp;

/** `<bg-position>`: one to four values, e.g. `center`, `left 10px`, `right 10px bottom 20px` */
export type CssBgPosition =
  | CssBgPositionComponent
  | `${CssBgPositionComponent} ${CssBgPositionComponent}`
  | `${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose}`
  | `${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose}`;

/** A single repeat keyword used inside the two value form of `<repeat-style>` */
export type CssRepeatKeyword = "repeat" | "space" | "round" | "no-repeat";

/** `<repeat-style>`: `repeat-x`, `repeat-y` or one or two repeat keywords */
export type CssRepeatStyle =
  | "repeat-x"
  | "repeat-y"
  | CssRepeatKeyword
  | `${CssRepeatKeyword} ${CssRepeatKeyword}`;

/** A single `<bg-size>` component: `auto`, a length, a percentage or a function */
export type CssBgSizeComponent =
  | "auto"
  | CssLength
  | CssVar
  | CssCalc
  | CssMin
  | CssMax
  | CssClamp
  | 0;

/** A loose `<bg-size>` component: allows any string */
export type CssBgSizeComponentLoose =
  | "auto"
  | string
  | CssVar
  | CssCalc
  | CssMin
  | CssMax
  | CssClamp
  | 0;

/** `<bg-size>`: `cover`, `contain`, or one or two size values (`width height`) */
export type CssBgSize =
  | "cover"
  | "contain"
  | CssBgSizeComponent
  | `${CssBgSizeComponent} ${CssBgSizeComponent}`;

/** `<bg-position> / <bg-size>`, the position and size part of the `background` shorthand */
export type CssBgPositionSize =
  | `${CssBgPositionComponent} / ${CssBgSizeComponent}`
  | `${CssBgPositionComponent} ${CssBgPositionComponent} / ${CssBgSizeComponentLoose}`
  | `${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} / ${CssBgSizeComponent}`
  | `${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} ${CssBgPositionComponentLoose} / ${CssBgSizeComponent}`;

/** Any single value that can appear in a `background` layer */
export type CssBackgroundComponent =
  | CssBackgroundAttachment
  | CssVisualBox
  | CssColor
  | CssBgImage
  | CssBgPosition
  | CssRepeatStyle
  | CssBgPositionSize;
