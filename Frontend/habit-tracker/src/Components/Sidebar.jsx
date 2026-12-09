import { NavLink } from "react-router-dom";
import { LayoutDashboard, Target, ChartNoAxesCombined, Settings, UserRound } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";

const Sidebar = () => {
  const { language } = useLanguage();
  const bn = language === "bn";
  const links = [
    ["/dashboard", LayoutDashboard, bn ? "ড্যাশবোর্ড" : "Dashboard"],
    ["/habits", Target, bn ? "আমার অভ্যাস" : "My Habits"],
    ["/analytics", ChartNoAxesCombined, bn ? "অ্যানালিটিক্স" : "Analytics"],
    ["/profile", UserRound, bn ? "প্রোফাইল" : "Profile"],
    ["/settings", Settings, bn ? "সেটিংস" : "Settings"],
  ];

  return <aside className="w-full rounded-2xl border border-sky-100 bg-white p-3 dark:border-sky-400/10 dark:bg-[#102440] lg:w-60"><nav className="flex gap-2 overflow-x-auto lg:flex-col">{links.map(([to, Icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-sky-500/10 text-sky-600 dark:text-sky-300" : "text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}><Icon size={18} />{label}</NavLink>)}</nav></aside>;
};

export default Sidebar;
