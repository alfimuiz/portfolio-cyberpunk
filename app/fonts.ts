import { Chakra_Petch, JetBrains_Mono, Noto_Sans_JP } from "next/font/google"

/**
 * Fonts are self-hosted by next/font (no external <link> tags).
 *
 * Chakra Petch  — headings (600/700) and body (400/500)
 * JetBrains Mono — HUD labels, tags, code (400/500)
 * Noto Sans JP   — katakana accents only (700)
 */

export const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
})

export const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  // The Japanese family ships ~120 unicode-range slices; preloading them all
  // would push every route over the preload budget.
  preload: false,
})

export const fontVariables = `${chakraPetch.variable} ${jetBrainsMono.variable} ${notoSansJP.variable}`
