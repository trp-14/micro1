import { Archivo } from "next/font/google";

/** Variable font with the weight and width axes. The site uses widths from 100% to 120%. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  // globals.css has our own stand-ins, because wide headings need a different one.
  adjustFontFallback: false,
});
