import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Om Prakash Yadav — Full-Stack AI Engineer",
  description: "Selected work by Om Prakash Yadav, MTS 2 at Tessell. AI agents, cloud operations and full-stack applications built with React, TypeScript, Python and Rust."
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
