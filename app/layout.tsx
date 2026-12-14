import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jessica Carrasco — Visual Artist and Writer",
  description:
    "Portfolio of Jessica Carrasco, a Chilean visual artist, writer, and art teacher based in Canada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
