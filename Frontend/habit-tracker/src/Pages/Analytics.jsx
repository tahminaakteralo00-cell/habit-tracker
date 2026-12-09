
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  CheckCircle2,
  CalendarCheck,
  Flame,
  TrendingUp,
  BarChart3,
  RefreshCw,
} from "lucide-react";

import Navbar from "../Components/Navbar";
import api from "../Services/api";
import { useLanguage } from "../Context/LanguageContext";

const Analytics = () => {
  const { language } = useLanguage();
  const bn = language === "bn";

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await api("/analytics");
      setAnalytics(result.data);
    } catch (err) {
      setError(err.message || "Failed to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const stats = [
    {
      title: bn ? "মোট অভ্যাস" : "Total Habits",
      value: analytics?.totalHabits ?? 0,
      icon: Target,
      color: "from-sky-500 to-blue-600",
    },
    {
      title: bn ? "আজ সম্পন্ন" : "Completed Today",
      value: analytics?.completedToday ?? 0,
      icon: CheckCircle2,
      color: "from-emerald-500 to-green-600",
    },
    {
      title: bn ? "মোট Check-ins" : "Total Check-ins",
      value: analytics?.totalCheckIns ?? 0,
      icon: CalendarCheck,
      color: "from-violet-500 to-purple-600",
    },
    {
      title: bn ? "সেরা Streak" : "Best Streak",
      value: analytics?.bestStreak ?? 0,
      icon: Flame,
      color: "from-orange-500 to-amber-600",
    },
  ];

  const weeklyData = Array.isArray(analytics?.weeklyAnalytics)
    ? analytics.weeklyAnalytics
    : [];

  const maxCompleted = Math.max(
    1,
    ...weeklyData.map((item) => Number(item.completed) || 0)
  );

  const formatDay = (dateString) => {
    if (!dateString) return "";

    const date = new Date(`${dateString}T00:00:00`);

    return new Intl.DateTimeFormat(
      bn ? "bn-BD" : "en-US",
      { weekday: "short" }
    ).format(date);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
              <BarChart3 size={18} />
              {bn ? "আপনার অগ্রগতি" : "YOUR PROGRESS"}
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {bn ? "অ্যানালিটিক্স" : "Analytics"}
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {bn
                ? "আপনার অভ্যাসের অগ্রগতি ও পারফরম্যান্স দেখুন।"
                : "Track your habit progress and performance."}
            </p>
          </div>

          <button
            type="button"
            onClick={loadAnalytics}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 disabled:opacity-50 dark:text-sky-300"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            {bn ? "রিফ্রেশ" : "Refresh"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
          >
            <span>{error}</span>

            <button
              type="button"
              onClick={loadAnalytics}
              className="font-semibold underline"
            >
              {bn ? "আবার চেষ্টা করুন" : "Try again"}
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {bn ? "তথ্য লোড হচ্ছে..." : "Loading analytics..."}
            </p>
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm dark:border-sky-400/10 dark:bg-[#102440]"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {stat.title}
                        </p>

                        <h2 className="mt-3 text-3xl font-bold">
                          {stat.value}
                        </h2>
                      </div>

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}
                      >
                        <Icon size={23} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Weekly Analytics */}
            <section className="mt-8 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm dark:border-sky-400/10 dark:bg-[#102440] sm:p-7">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="text-sky-500" size={21} />

                    <h2 className="text-xl font-bold">
                      {bn ? "সাপ্তাহিক অগ্রগতি" : "Weekly Progress"}
                    </h2>
                  </div>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {bn
                      ? "গত ৭ দিনের সম্পন্ন করা অভ্যাস"
                      : "Completed habits over the last 7 days"}
                  </p>
                </div>

                <span className="rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300">
                  {bn ? "শেষ ৭ দিন" : "Last 7 Days"}
                </span>
              </div>

              {weeklyData.length > 0 ? (
                <div className="flex h-64 items-end justify-between gap-3 border-b border-slate-200 pb-2 dark:border-slate-700">
                  {weeklyData.map((item, index) => {
                    const completed = Number(item.completed) || 0;
                    const height = (completed / maxCompleted) * 100;

                    return (
                      <div
                        key={item.date || index}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                      >
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {completed}
                        </span>

                        <div className="flex h-[75%] w-full items-end justify-center">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{
                              duration: 0.7,
                              delay: index * 0.08,
                            }}
                            className="w-full max-w-12 rounded-t-xl bg-gradient-to-t from-sky-600 to-cyan-400"
                            style={{ minHeight: completed > 0 ? "6px" : "0px" }}
                            title={`${item.date}: ${completed}`}
                          />
                        </div>

                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {formatDay(item.date)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex min-h-48 flex-col items-center justify-center text-center">
                  <BarChart3
                    size={42}
                    className="mb-3 text-slate-300 dark:text-slate-600"
                  />

                  <p className="font-semibold text-slate-600 dark:text-slate-300">
                    {bn ? "এখনো কোনো তথ্য নেই" : "No analytics data yet"}
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {bn
                      ? "অভ্যাসে Check-in শুরু করলে এখানে অগ্রগতি দেখা যাবে।"
                      : "Your progress will appear here after habit check-ins."}
                  </p>
                </div>
              )}
            </section>

            {/* Summary */}
            <section className="mt-8 rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-500/10 to-cyan-400/10 p-6 dark:border-sky-400/10">
              <h2 className="text-lg font-bold">
                {bn ? "আপনার অগ্রগতির সারাংশ" : "Your Progress Summary"}
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {bn
                  ? `আপনার মোট ${analytics?.totalHabits ?? 0}টি অভ্যাস রয়েছে। আজ ${analytics?.completedToday ?? 0}টি অভ্যাস সম্পন্ন করেছেন এবং মোট ${analytics?.totalCheckIns ?? 0}টি Check-in করেছেন।`
                  : `You have ${analytics?.totalHabits ?? 0} habits. You completed ${analytics?.completedToday ?? 0} habits today and have made ${analytics?.totalCheckIns ?? 0} check-ins in total.`}
              </p>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Analytics;
