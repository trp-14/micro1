import type { Metadata } from "next";
import type { ReactNode } from "react";
import { archivo } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Arus styleguide",
  robots: { index: false },
};

export default function StyleguideLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
