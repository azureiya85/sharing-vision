import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sharing Vision — Article Dashboard",
  description: "Manage articles: publish, draft, and trash.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
