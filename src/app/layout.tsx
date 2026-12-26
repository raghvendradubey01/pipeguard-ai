import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PipeGuard AI — Water Network Intelligence",
  description: "Explainable water network monitoring and leak-risk prioritization prototype."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}