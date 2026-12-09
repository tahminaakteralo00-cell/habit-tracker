import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Flame, Target, TrendingUp,
  CalendarCheck, Sparkles, ShieldCheck, BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const Home = () => {
  const { user } = useAuth();
  const { language } = useLanguage();
  const bn = language === "bn";

  const features = [
    {
      icon: Target,
      title: bn ? "অভ্যাস গুছিয়ে রাখুন" : "Organize Your Habits",
      description: bn ? "আপনার দৈনন্দিন লক্ষ্যগুলো এক জায়গায় তৈরি ও পরিচালনা করুন।" : "Create and manage your daily goals in one simple place.",
    },
    {
      icon: Flame,
      title: bn ? "Streak ধরে রাখুন" : "Build Your Streak",
      description: bn ? "প্রতিদিনের ধারাবাহিকতা দেখুন এবং নিজের অগ্রগতি ধরে রাখুন।" : "Stay consistent and see how your daily effort adds up.",
    },
    {
      icon: BarChart3,
      title: bn ? "অগ্রগতি বিশ্লেষণ" : "Understand Your Progress",
      description: bn ? "সাপ্তাহিক অগ্রগতি ও Check-in-এর পরিসংখ্যান দেখুন।" : "Review weekly progress and your check-in activity.",
    },
  ];

  const steps = [
    [ "01", bn ? "অ্যাকাউন্ট তৈরি করুন" : "Create an account", bn ? "আপনার নিজের নিরাপদ অ্যাকাউন্ট খুলুন।" : "Set up your personal account." ],
    [ "02", bn ? "অভ্যাস যোগ করুন" : "Add your habits", bn ? "যে অভ্যাসগুলো গড়তে চান সেগুলো লিখুন।" : "Choose the habits you want to build." ],
    [ "03", bn ? "প্রতিদিন Check-in করুন" : "Check in every day", bn ? "কাজ শেষ হলে Check-in দিয়ে অগ্রগতি দেখুন।" : "Mark completed habits and track your progress." ],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-sky-50 text-slate-900 dark:bg-[#071426] dark:text-white">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-sky-400/20 blur-[110px]" />
          <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-400/15 blur-[110px]" />
          <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-xs font-bold tracking-wide text-sky-700 dark:text-sky-300">
                <Sparkles size={15} />
                {bn ? "ছোট পদক্ষেপ, বড় পরিবর্তন" : "SMALL STEPS, BIG CHANGES"}
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                {bn ? "প্রতিদিনের অভ্যাসে " : "Build a better life, "}
                <span className="bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent">
                  {bn ? "গড়ে তুলুন ভালো জীবন" : "one habit at a time."}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                {bn
                  ? "আপনার লক্ষ্য ঠিক করুন, প্রতিদিনের অভ্যাস সম্পন্ন করুন এবং নিজের অগ্রগতি সহজেই ট্র্যাক করুন।"
                  : "Set meaningful goals, complete your daily habits, and turn consistency into progress with a simple personal tracker."}
              </p>
              <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
                <Link to={user ? "/dashboard" : "/register"} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-sky-500/30">
                  {user ? (bn ? "ড্যাশবোর্ডে যান" : "Go to Dashboard") : (bn ? "শুরু করুন" : "Get Started")}
                  <ArrowRight size={18} />
                </Link>
                {!user && (
                  <Link to="/login" className="inline-flex items-center justify-center rounded-xl border border-sky-500/30 bg-white/70 px-7 py-3.5 text-sm font-bold text-sky-700 transition hover:bg-sky-500/10 dark:bg-white/5 dark:text-sky-300">
                    {bn ? "লগইন" : "Sign In"}
                  </Link>
                )}
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-emerald-500" />{bn ? "ব্যক্তিগত অ্যাকাউন্ট" : "Personal account"}</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-sky-500" />{bn ? "সহজ Check-in" : "Simple daily check-ins"}</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, delay: .1 }} className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-sky-400/20 to-cyan-300/10 blur-2xl" />
              <div className="relative rounded-[2rem] border border-sky-200/80 bg-white/90 p-5 shadow-2xl shadow-sky-950/10 backdrop-blur-xl dark:border-sky-400/15 dark:bg-[#102440]/90 sm:p-7">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">{bn ? "আজকের সারাংশ" : "TODAY'S OVERVIEW"}</p>
                    <h2 className="mt-1 text-xl font-extrabold">{bn ? "চালিয়ে যান!" : "Keep it going!"}</h2>
                  </div>
                  <div className="rounded-2xl bg-orange-500/10 p-3 text-orange-500"><Flame size={25} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-sky-500/10 p-4">
                    <Target className="mb-3 text-sky-500" size={22} />
                    <p className="text-2xl font-black">04</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{bn ? "মোট অভ্যাস" : "Total habits"}</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-500/10 p-4">
                    <CheckCircle2 className="mb-3 text-emerald-500" size={22} />
                    <p className="text-2xl font-black">03</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{bn ? "সম্পন্ন" : "Completed"}</p>
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    [bn ? "সকালে হাঁটা" : "Morning walk", true],
                    [bn ? "বই পড়া" : "Read a book", true],
                    [bn ? "পানি পান" : "Drink water", true],
                    [bn ? "কোডিং অনুশীলন" : "Practice coding", false],
                  ].map(([label, done]) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${done ? "bg-emerald-500 text-white" : "border-2 border-slate-300 dark:border-slate-600"}`}>
                        {done && <CheckCircle2 size={16} />}
                      </span>
                      <span className={`flex-1 text-sm font-medium ${done ? "text-slate-400 line-through" : "text-slate-700 dark:text-slate-200"}`}>{label}</span>
                      {done && <span className="text-xs font-semibold text-emerald-500">{bn ? "সম্পন্ন" : "Done"}</span>}
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 p-4 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div><p className="text-xs text-white/80">{bn ? "সাপ্তাহিক অগ্রগতি" : "WEEKLY PROGRESS"}</p><p className="mt-1 text-lg font-bold">75%</p></div>
                    <TrendingUp size={27} />
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25"><div className="h-full w-3/4 rounded-full bg-white" /></div>
                </div>
                <p className="mt-4 text-center text-[10px] text-slate-400">{bn ? "ডেমো প্রিভিউ — আপনার ডেটা নয়" : "Illustrative preview — not your personal data"}</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-sky-600 dark:text-sky-400">{bn ? "ফিচারসমূহ" : "FEATURES"}</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{bn ? "আপনার অভ্যাসের সঙ্গী" : "Everything you need to stay consistent"}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">{bn ? "সহজ টুল দিয়ে প্রতিদিনের অগ্রগতি দৃশ্যমান করুন।" : "A focused set of tools to make your daily progress visible."}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return <motion.article key={feature.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-sky-400/10 dark:bg-[#102440]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500"><Icon size={24} /></div>
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">{feature.description}</p>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="border-y border-sky-100 bg-white/70 py-16 dark:border-sky-400/10 dark:bg-[#0b1c32]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-sky-600 dark:text-sky-400">{bn ? "কীভাবে কাজ করে" : "HOW IT WORKS"}</p>
              <h2 className="mt-3 text-3xl font-extrabold">{bn ? "মাত্র তিনটি ধাপ" : "Get started in three steps"}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {steps.map(([number, title, description]) => <div key={number} className="rounded-2xl border border-sky-100 bg-sky-50/70 p-6 dark:border-sky-400/10 dark:bg-[#102440]">
                <span className="text-3xl font-black text-sky-500/50">{number}</span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">{description}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-500 px-6 py-12 text-center text-white shadow-xl shadow-sky-900/15 sm:px-12">
            <CalendarCheck className="mx-auto mb-4" size={34} />
            <h2 className="text-2xl font-extrabold sm:text-3xl">{bn ? "আজই শুরু করুন" : "Start building better habits today"}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/80">{bn ? "একটি ছোট অভ্যাস দিয়ে শুরু করুন। ধারাবাহিকতাই আপনার সবচেয়ে বড় শক্তি।" : "Start with one small habit. Consistency is where meaningful change begins."}</p>
            <Link to={user ? "/dashboard" : "/register"} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-sky-700 transition hover:bg-sky-50">
              {user ? (bn ? "ড্যাশবোর্ড খুলুন" : "Open Dashboard") : (bn ? "ফ্রি অ্যাকাউন্ট তৈরি করুন" : "Create Your Account")} <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-sky-100 px-4 py-7 text-center text-xs text-slate-500 dark:border-sky-400/10 dark:text-slate-400">
        © {new Date().getFullYear()} Habit Tracker. {bn ? "প্রতিদিন একটু একটু করে এগিয়ে যান।" : "Make every day count."}
      </footer>
    </div>
  );
};

export default Home;
