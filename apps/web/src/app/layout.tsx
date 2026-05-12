import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { websiteConfig } from "@repo/config";
import { cn } from "@repo/ui/lib/utils";
import { Providers } from "@/app/providers";
import { fontsVariable } from "@repo/ui/fonts";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: websiteConfig.name,
  description: websiteConfig.description.en,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "zh-CN": "/zh",
    },
  },
  icons: {
    icon: [{ url: websiteConfig.icon.src, href: websiteConfig.icon.src }],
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
        <Suspense>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}
