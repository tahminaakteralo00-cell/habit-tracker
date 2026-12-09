
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Globe,
  Settings as SettingsIcon,
  Moon,
  Sun,
  Languages,
  LogOut,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import { useAuth } from "../Context/AuthContext";
import { useTheme } from "../Context/ThemeContext";
import { useLanguage } from "../Context/LanguageContext";

const Settings = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  const bn = language === "bn";

  const createdDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(
        bn ? "bn-BD" : "en-US",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : bn
      ? "তথ্য নেই"
      : "Not available";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
            <SettingsIcon size={18} />
            {bn ? "অ্যাকাউন্ট কন্ট্রোল" : "ACCOUNT CONTROL"}
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            {bn ? "সেটিংস" : "Settings"}
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {bn
              ? "আপনার প্রোফাইল এবং অ্যাপের পছন্দ পরিবর্তন করুন।"
              : "Manage your profile and application preferences."}
          </p>
        </div>

        {/* Profile Information */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-2xl border border-sky-100 bg-white p-6 shadow-sm dark:border-sky-400/10 dark:bg-[#102440]"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <User size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                {bn ? "প্রোফাইল তথ্য" : "Profile Information"}
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                {bn
                  ? "আপনার অ্যাকাউন্টের তথ্য"
                  : "Your account details"}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#071426]/70">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <User size={16} />
                {bn ? "আপনার নাম" : "Full Name"}
              </div>

              <p className="font-semibold">
                {user?.name || "Not available"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#071426]/70">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Mail size={16} />
                {bn ? "ইমেইল" : "Email Address"}
              </div>

              <p className="break-all font-semibold">
                {user?.email || "Not available"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#071426]/70">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Globe size={16} />
                {bn ? "টাইম জোন" : "Time Zone"}
              </div>

              <p className="font-semibold">
                {user?.timeZone || "Asia/Dhaka"}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#071426]/70">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <CalendarDays size={16} />
                {bn ? "অ্যাকাউন্ট তৈরি" : "Account Created"}
              </div>

              <p className="font-semibold">
                {createdDate}
              </p>
            </div>

          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck size={16} className="text-emerald-500" />
            {bn
              ? "আপনার প্রোফাইল তথ্য নিরাপদে সংরক্ষিত আছে।"
              : "Your profile information is securely stored."}
          </p>
        </motion.section>

        {/* Appearance Settings */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 rounded-2xl border border-sky-100 bg-white p-6 shadow-sm dark:border-sky-400/10 dark:bg-[#102440]"
        >
          <h2 className="mb-5 text-lg font-bold">
            {bn ? "অ্যাপের পছন্দ" : "Application Preferences"}
          </h2>

          {/* Theme */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 py-4 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
              </div>

              <div>
                <p className="font-semibold">
                  {bn ? "থিম পরিবর্তন" : "Appearance Theme"}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {theme === "dark"
                    ? bn ? "ডার্ক মোড চালু আছে" : "Dark mode is active"
                    : bn ? "লাইট মোড চালু আছে" : "Light mode is active"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-xl bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
            >
              {theme === "dark"
                ? bn ? "লাইট মোড" : "Light Mode"
                : bn ? "ডার্ক মোড" : "Dark Mode"}
            </button>
          </div>

          {/* Language */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                <Languages size={20} />
              </div>

              <div>
                <p className="font-semibold">
                  {bn ? "ভাষা পরিবর্তন" : "Language"}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {language === "en" ? "English" : "বাংলা"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleLanguage}
              className="rounded-xl bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
            >
              {language === "en" ? "বাংলা" : "English"}
            </button>
          </div>
        </motion.section>

        {/* Account Actions */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm dark:border-red-400/10 dark:bg-[#102440]"
        >
          <h2 className="mb-2 text-lg font-bold">
            {bn ? "অ্যাকাউন্ট অ্যাকশন" : "Account Actions"}
          </h2>

          <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
            {bn
              ? "আপনার অ্যাকাউন্ট থেকে নিরাপদে বের হয়ে যান।"
              : "Securely sign out from your account."}
          </p>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            <LogOut size={18} />
            {bn ? "লগআউট" : "Logout"}
          </button>
        </motion.section>

      </main>
    </div>
  );
};

export default Settings;
