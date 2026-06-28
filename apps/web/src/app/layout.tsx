import "./globals.css";
import type { Metadata } from "next";
import { CoreProvider } from "@repo/core";

export const metadata: Metadata = {
  title: "Next.js Enterprise Reference Architecture",
  description:
    "World-class production reference architecture for enterprise Next.js applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <CoreProvider>{children}</CoreProvider>
      </body>
    </html>
  );
}
