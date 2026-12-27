import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PipeGuard AI — Municipal Water Operations Console",
  description: "Interactive water network operations prototype with synthetic telemetry, explainable risk signals and local incident workflows."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}