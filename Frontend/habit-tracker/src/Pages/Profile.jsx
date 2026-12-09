import { motion } from "framer-motion";
import { UserRound, Mail, Globe, CalendarDays, ShieldCheck, ArrowLeft, Settings2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const Profile = () => {
  const { user } = useAuth();
  const { language } = useLanguage();
  const bn = language === "bn";

  const createdAt = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(bn ? "bn-BD" : "en-US", {
        day: "numeric", month: "long", year: "numeric",
      })
    : (bn ? "তথ্য নেই" : "Not available");

  const fields = [
    { icon: UserRound, label: bn ? "নাম" : "Full name", value: user?.name || "—" },
    { icon: Mail, label: bn ? "ইমেইল" : "Email address", value: user?.email || "—" },
    { icon: Globe, label: bn ? "টাইম জোন" : "Time zone", value: user?.timeZone || "Asia/Dhaka" },
    { icon: CalendarDays, label: bn ? "অ্যাকাউন্ট তৈরি" : "Member since", value: createdAt },
  ];

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 dark:bg-[#071426] dark:text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-sky-600 dark:text-sky-400">{bn ? "ব্যক্তিগত তথ্য" : "PERSONAL ACCOUNT"}</p>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{bn ? "আমার প্রোফাইল" : "My Profile"}</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{bn ? "আপনার অ্যাকাউন্টের তথ্য এক জায়গায় দেখুন।" : "View your account information in one place."}</p>
        </div>

        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm dark:border-sky-400/10 dark:bg-[#102440]">
          <div className="bg-gradient-to-r from-sky-600 to-cyan-500 p-7 text-white sm:p-9">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-3xl font-black backdrop-blur">
                {(user?.name || "U").trim().charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm text-white/75">{bn ? "স্বাগতম" : "Welcome"}</p>
                <h2 className="mt-1 break-words text-2xl font-extrabold">{user?.name || "User"}</h2>
                <p className="mt-1 break-all text-sm text-white/80">{user?.email || ""}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">
            {fields.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-700/60 dark:bg-[#071426]/60">
                <div className="mb-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Icon size={17} className="text-sky-500" /> {label}
                </div>
                <p className="break-words font-bold">{value}</p>
              </div>
            ))}
          </div>

          <div className="mx-5 mb-5 flex items-start gap-3 rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300 sm:mx-8 sm:mb-8">
            <ShieldCheck className="mt-0.5 shrink-0" size={19} />
            <p>{bn ? "আপনার প্রোফাইল তথ্য আপনার অ্যাকাউন্টের সঙ্গে সংরক্ষিত আছে। নিরাপত্তার জন্য পাসওয়ার্ড এখানে দেখানো হয় না।" : "Your profile information is associated with your account. Your password is never displayed here."}</p>
          </div>
        </motion.section>

        <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
          <Link to="/dashboard" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-500/20 px-5 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/10 dark:text-sky-300"><ArrowLeft size={17} />{bn ? "ড্যাশবোর্ডে ফিরুন" : "Back to Dashboard"}</Link>
          <Link to="/settings" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"><Settings2 size={17} />{bn ? "সেটিংস" : "Settings"}</Link>
        </div>
      </main>
    </div>
  );
};

export default Profile;
