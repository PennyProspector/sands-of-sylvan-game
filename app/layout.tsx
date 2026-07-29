import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sands of Sylvan: The Staff of Dreams",
  description: "A storybook exploration adventure through the dreaming wilds of Sylvan.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
