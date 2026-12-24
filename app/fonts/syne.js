// app/fonts/syne.js
// Kept apart from ./index.js so Syne is only preloaded on the page that uses it (/embed-code).
// Licence: ./licenses/syne-OFL.txt
import localFont from "next/font/local";

// Was (app/embed-code/page.jsx): Syne({ subsets: ["latin"], weight: ["600","700","800"], variable: "--font-syne" })
export const syne = localFont({
  src: [{ path: "./syne-latin-wght.woff2", weight: "600 800", style: "normal" }],
  variable: "--font-syne",
});
