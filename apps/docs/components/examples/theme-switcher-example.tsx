"use client";

import { ThemeSwitcher } from "eclipse/components/ui/theme-switcher";
import type { ThemeSwitcherValue } from "eclipse/components/ui/theme-switcher";
import { useState } from "react";

export const ThemeSwitcherExample = ({
  iconOnly,
  options,
}: {
  iconOnly?: boolean;
  options?: ThemeSwitcherValue[];
}) => {
  const [theme, setTheme] = useState<ThemeSwitcherValue>("system");

  return (
    <ThemeSwitcher
      iconOnly={iconOnly}
      onValueChange={setTheme}
      options={options}
      value={theme}
    />
  );
};
