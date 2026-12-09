
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../Context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle theme"
      className="flex h-10 items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-3 text-sky-600 transition-all duration-300 hover:bg-sky-500/20 dark:text-sky-300"
    >
      {theme === "dark" ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}

      <span className="hidden sm:inline">
        {theme === "dark" ? "Light" : "Dark"}
      </span>
    </button>
  );
};

export default ThemeToggle;
