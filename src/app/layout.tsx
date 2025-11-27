// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manik Batra • Global Data Product Leader",
  description:
    "Portfolio of Manik Batra, Global Data Product Leader focused on AI-ready data platforms, Salesforce, Foundry, Veeva, and enterprise transformation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-neutral-950 text-neutral-50">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
