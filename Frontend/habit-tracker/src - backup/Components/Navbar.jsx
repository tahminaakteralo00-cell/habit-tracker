
import { Languages } from "lucide-react";
import { NavLink } from "react-router-dom";

import { useLanguage } from "../Context/LanguageContext";
import { useAuth } from "../Context/AuthContext";

import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { user } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
        : "text-slate-600 hover:bg-sky-500/10 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-sky-500/10 bg-white/90 px-4 py-3 backdrop-blur-xl dark:bg-[#071426]/90 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">

        <NavLink to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-xl text-white shadow-lg shadow-sky-500/20">
            ✓
          </div>

          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {t("appName")}
          </span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-1">
          {user && (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                {t("dashboard")}
              </NavLink>

              <NavLink to="/habits" className={navLinkClass}>
                {bnLabel(language, "আমার অভ্যাস", "Habits")}
              </NavLink>

              <NavLink to="/analytics" className={navLinkClass}>
                {t("analytics")}
              </NavLink>

              <NavLink to="/settings" className={navLinkClass}>
                {t("settings")}
              </NavLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Change language"
            className="flex h-10 items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
          >
            <Languages size={18} />
            {language === "en" ? "বাংলা" : "English"}
          </button>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

const bnLabel = (language, bangla, english) =>
  language === "bn" ? bangla : english;

export default Navbar;
