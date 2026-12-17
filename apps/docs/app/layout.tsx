import { ThemeProvider } from "eclipse/components/ui/theme-provider";

import "./globals.css";
import { NextProvider } from "fumadocs-core/framework/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  description: "Eclipse design system",
  title: {
    default: "Eclipse",
    template: "%s · Eclipse",
  },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" suppressHydrationWarning>
    <body className="bg-background text-foreground antialiased">
      {/* Keep System as a distinct comparison mode, even on dark devices. */}
      <ThemeProvider
        enableSystem={false}
        storageKey="eclipse-theme"
        themes={["light", "system", "dark"]}
      >
        <NextProvider>{children}</NextProvider>
      </ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
