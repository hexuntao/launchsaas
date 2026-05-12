import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { cn } from "@repo/ui/lib/utils";
import { Providers } from "@/app/providers";
import { fontsVariable } from "@repo/ui/fonts";

export const metadata: Metadata = {
  title: "LaunchSaaS",
  description: "Production-grade SaaS starter built on LaunchBase",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "zh-CN": "/zh",
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", href: "/icon.svg" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("antialiased", fontsVariable, "font-sans")}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
