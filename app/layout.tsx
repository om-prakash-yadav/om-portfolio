import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Om Prakash Yadav | Software & AI Engineer",
  description: "Om Prakash Yadav — software engineer building agentic AI, cloud-native applications and thoughtful digital products. Explore experience, projects and technical skills.",
  openGraph: { title: "Om Prakash Yadav | Software & AI Engineer", description: "AI, cloud operations and full-stack engineering.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
