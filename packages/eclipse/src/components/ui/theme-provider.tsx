import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ComponentProps } from "react";

/** Puts the `dark` class on `<html>` and follows the system theme by default. */
function ThemeProvider(props: ComponentProps<typeof NextThemeProvider>) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    />
  );
}

export { ThemeProvider };
