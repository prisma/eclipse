import "./global.css";
import { Provider } from "@/components/provider";
import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Eclipse Design System",
    template: "%s | Eclipse Design System",
  },
  description: "Eclipse — Prisma's design system",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background-neutral-weak">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
