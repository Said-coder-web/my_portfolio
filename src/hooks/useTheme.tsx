import {useEffect, useState, type Dispatch, type SetStateAction} from "react";

export type ThemeMood = "light" | "dark" | "system";
type SetThemeMood = Dispatch<SetStateAction<ThemeMood>>;

export function useTheme(): [ThemeMood, SetThemeMood] {
  const [themeMood, setThemeMood] = useState<ThemeMood>(
    () => (localStorage.getItem("theme") as ThemeMood) || "system",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeMood);
    localStorage.setItem("theme", themeMood);
  }, [themeMood]);

  return [themeMood, setThemeMood];
}
