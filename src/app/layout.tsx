import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EOSP | Enterprise Offensive Security Program",
  description: "A structured, authorized cybersecurity learning platform."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}