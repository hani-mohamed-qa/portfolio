import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hani Mohamed | Portfolio",
  description: "Professional portfolio of Hani Mohamed, Software Test Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
