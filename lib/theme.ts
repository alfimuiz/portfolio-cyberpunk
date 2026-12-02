/**
 * Design tokens — cyberpunk portfolio.
 *
 * Source of truth: DESIGN.md (YAML frontmatter, normative). Values here must
 * stay identical to the CSS variables in `app/globals.css`.
 *
 * Only place in the app where raw colour literals are allowed.
 */

export const THEME = {
  /** Page background. */
  background: "#040306",
  /** Cards, panels, navbar. */
  surface: "#0b0a12",
  /** Primary text. */
  foreground: "#cdf6ff",
  /** Secondary text, labels, tags. */
  muted: "#8fb4c0",
  /** Main accent: links, focus, glow, active lines. */
  primary: "#22c8ff",
  /** Secondary accent: small labels, warnings, glitch ghost. */
  accent: "#ff2742",
  /** Dark red gradient for backgrounds only. */
  haze: "#5c0820",
} as const

export type ThemeToken = keyof typeof THEME

/** Border colour: primary at 25% over the background. */
export const BORDER_ALPHA = "25%"
/** Focus ring: primary at 45%. */
export const RING_ALPHA = "45%"

/** Font stacks. Loaded through `next/font/google` in `app/fonts.ts`. */
export const FONT_STACKS = {
  heading: '"Chakra Petch", "Segoe UI", system-ui, sans-serif',
  body: '"Chakra Petch", "Segoe UI", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace',
  jp: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',
} as const

/** Radii — sharp HUD shapes, 4px maximum (DESIGN.md `rounded`). */
export const RADII = {
  none: "0px",
  sm: "2px",
  md: "4px",
} as const

/** Spacing scale from DESIGN.md. */
export const SPACING = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "40px",
  section: "96px",
} as const
