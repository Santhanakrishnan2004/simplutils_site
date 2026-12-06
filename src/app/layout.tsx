import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://simplutils.santhanakrishnan.dev"),
  title: {
    default: "simplutils — small utilities, less busywork",
    template: "%s · simplutils",
  },
  description:
    "A friendly Python toolbox with 53 developer utilities, practical examples, and a private in-browser playground.",
  openGraph: {
    title: "simplutils — small utilities, less busywork",
    description:
      "Explore 53 developer utilities with copy-ready Python and CLI examples.",
    url: "https://simplutils.santhanakrishnan.dev",
    siteName: "simplutils",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
