import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#071015",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://play.sandsofsylvan.com"),
  title: "Sands of Sylvan: The Staff of Dreams",
  description: "Explore the Great Meeting Place in a peaceful 3D storybook quest of knowledge, character, and wonder.",
  openGraph: {
    title: "Sands of Sylvan: The Staff of Dreams",
    description: "A storybook quest of knowledge, character, and wonder.",
    images: [{ url: "/og.png", width: 1760, height: 921, alt: "The Great Breath gives birth to the world of Sylvan" }],
  },
  icons: { icon: "/favicon.svg" },
  twitter: {
    card: "summary_large_image",
    title: "Sands of Sylvan: The Staff of Dreams",
    description: "A storybook quest of knowledge, character, and wonder.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
