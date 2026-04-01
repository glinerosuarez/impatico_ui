import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Impatico — ESG Transparency Platform",
  description: "AI-powered multi-stakeholder platform for ESG transparency and accountability",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
