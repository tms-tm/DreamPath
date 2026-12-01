import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { THEME_BOOT_SCRIPT } from "@/features/settings/themeBoot";

export const metadata: Metadata = {
  title: "DreamPath — Student Career Exploration Dashboard",
  description:
    "Explore real-world careers, interactive simulations, and skill journeys for Malaysian secondary students (Nebula tier, ages 13–17, Form 1–5).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface min-h-screen antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
