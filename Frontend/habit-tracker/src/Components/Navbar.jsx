import { Languages, UserRound } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { useLanguage } from "../Context/LanguageContext";
import { useAuth } from "../Context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { user } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
        : "text-slate-600 hover:bg-sky-500/10 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-sky-500/10 bg-white/90 px-3 py-3 backdrop-blur-xl dark:bg-[#071426]/90 sm:px-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-xl font-bold text-white shadow-lg shadow-sky-500/20">✓</div>
          <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">{t("appName")}</span>
        </Link>

        <div className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-0.5 sm:order-2 sm:w-auto">
          {user ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>{t("dashboard")}</NavLink>
              <NavLink to="/habits" className={navLinkClass}>{language === "bn" ? "আমার অভ্যাস" : "Habits"}</NavLink>
              <NavLink to="/analytics" className={navLinkClass}>{t("analytics")}</NavLink>
              <NavLink to="/profile" className={navLinkClass}>{language === "bn" ? "প্রোফাইল" : "Profile"}</NavLink>
              <NavLink to="/settings" className={navLinkClass}>{t("settings")}</NavLink>
            </>
          ) : (
            <NavLink to="/" end className={navLinkClass}>{language === "bn" ? "হোম" : "Home"}</NavLink>
          )}
        </div>

        <div className="order-2 ml-auto flex shrink-0 items-center gap-2 sm:order-3">
          {user && <Link to="/profile" aria-label="Open profile" className="hidden h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 hover:bg-sky-500/20 dark:text-sky-300 sm:flex"><UserRound size={18} /></Link>}
          <button type="button" onClick={toggleLanguage} aria-label="Change language" className="flex h-10 items-center gap-1.5 rounded-xl border border-sky-500/20 bg-sky-500/10 px-2.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300 sm:gap-2 sm:px-3 sm:text-sm"><Languages size={17} />{language === "en" ? "বাংলা" : "English"}</button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
