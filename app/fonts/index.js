// app/fonts/index.js
// Self-hosted fonts, so no build has to download anything from Google Fonts.
// Each .woff2 is the "latin" subset file that the Google Fonts loader used to download
// (fonts.gstatic.com). Sora, DM Sans and Syne are variable fonts: one file covers
// the weight range. Licences (SIL OFL 1.1) are in ./licenses.
import localFont from "next/font/local";

// Was: Sora({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-sora", display: "swap", preload: true })
export const sora = localFont({
  src: [{ path: "./sora-latin-wght.woff2", weight: "400 800", style: "normal" }],
  variable: "--font-sora",
  display: "swap",
  preload: true,
});

// Was: DM_Sans({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-dm-sans", display: "swap", preload: true })
export const dmSans = localFont({
  src: [{ path: "./dm-sans-latin-wght.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

// Was: Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal","italic"], variable: "--font-instrument-serif", display: "swap", preload: true })
export const instrumentSerif = localFont({
  src: [
    { path: "./instrument-serif-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman", // serif font: same fallback the Google Fonts loader used
});

// Syne is only used on /embed-code, so it lives in ./syne.js: fonts declared in this
// file are preloaded on every page that imports it (the root layout imports it).
