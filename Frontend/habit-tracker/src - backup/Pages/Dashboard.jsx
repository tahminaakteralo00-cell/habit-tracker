
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  CheckCircle2,
  Clock,
  Flame,
  Plus,
  Trash2,
  Check,
  Activity,
  CalendarDays,
  TrendingUp,
  X,
  RefreshCw,
  LogOut,
  Sparkles,
} from "lucide-react";

import Navbar from "../Components/Navbar";
import { useAuth } from "../Context/AuthContext";
import { useHabits } from "../Context/HabitContext";
import { useLanguage } from "../Context/LanguageContext";
import api from "../Services/api";

const getToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = {};
  parts.forEach(({ type, value }) => {
    values[type] = value;
  });

  return `${values.year}-${values.month}-${values.day}`;
};

const Dashboard = () => {
  const { user, logout } = useAuth();

  const {
    habits,
    loading: habitsLoading,
    error: habitsError,
    addHabit,
    removeHabit,
    checkIn,
  } = useHabits();

  const { language } = useLanguage();
  const bn = language === "bn";

  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState("");
  const [busyHabitId, setBusyHabitId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    color: "#0EA5E9",
  });

  const today = getToday();

  const loadAnalytics = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setAnalyticsLoading(true);

      setAnalyticsError("");

      const result = await api("/analytics");
      setAnalytics(result.data);
    } catch (error) {
      setAnalyticsError(error.message);
    } finally {
      setAnalyticsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics(true);
  }, [loadAnalytics]);

  const handleCreateHabit = async (e) => {
    e.preventDefault();
    setActionError("");

    if (formData.title.trim().length < 2) {
      setActionError(
        bn
          ? "অভ্যাসের নাম কমপক্ষে ২ অক্ষরের হতে হবে।"
          : "Habit title must be at least 2 characters."
      );
      return;
    }

    try {
      setFormLoading(true);

      await addHabit({
        title: formData.title.trim(),
        description: formData.description.trim(),
        color: formData.color,
      });

      setFormData({
        title: "",
        description: "",
        color: "#0EA5E9",
      });

      setShowForm(false);
      await loadAnalytics();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleCheckIn = async (habitId) => {
    setActionError("");

    try {
      setBusyHabitId(habitId);
      await checkIn(habitId);
      await loadAnalytics();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusyHabitId(null);
    }
  };

  const handleDelete = async (habitId) => {
    const confirmed = window.confirm(
      bn
        ? "তুমি কি এই অভ্যাসটি মুছে ফেলতে চাও?"
        : "Are you sure you want to delete this habit?"
    );

    if (!confirmed) return;

    try {
      setActionError("");
      setBusyHabitId(habitId);
      await removeHabit(habitId);
      await loadAnalytics();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusyHabitId(null);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.replace("/login");
  };

  const stats = [
    {
      label: bn ? "মোট অভ্যাস" : "Total Habits",
      value: analytics?.totalHabits ?? habits.length,
      icon: Target,
      color: "text-sky-500",
      background: "bg-sky-500/10",
    },
    {
      label: bn ? "আজ সম্পন্ন" : "Completed Today",
      value: analytics?.completedToday ?? 0,
      icon: CheckCircle2,
      color: "text-emerald-500",
      background: "bg-emerald-500/10",
    },
    {
      label: bn ? "বাকি আছে" : "Pending Today",
      value: analytics?.pendingToday ?? 0,
      icon: Clock,
      color: "text-amber-500",
      background: "bg-amber-500/10",
    },
    {
      label: bn ? "সেরা স্ট্রিক" : "Best Streak",
      value: analytics?.bestStreak ?? 0,
      icon: Flame,
      color: "text-orange-500",
      background: "bg-orange-500/10",
      suffix: bn ? " দিন" : " days",
    },
  ];

  const weeklyData = analytics?.weeklyAnalytics ?? [];

  const maxWeeklyValue = Math.max(
    1,
    ...weeklyData.map((item) => Number(item.completed) || 0)
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* Dashboard Header */}
        <section className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1.5 text-xs font-bold tracking-wide text-sky-600 dark:text-sky-400">
              <Sparkles size={14} />
              {bn ? "তোমার ব্যক্তিগত ড্যাশবোর্ড" : "YOUR PERSONAL DASHBOARD"}
            </div>

            <h1 className="break-words text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              {bn ? "স্বাগতম" : "Welcome back"},{" "}
              <span className="text-sky-600 dark:text-sky-400">
                {user?.name || "User"}
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              {bn
                ? "প্রতিদিনের ছোট অভ্যাসই বড় পরিবর্তন আনে।"
                : "Small daily habits create big changes."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/20 sm:w-auto"
          >
            <LogOut size={17} />
            {bn ? "লগআউট" : "Logout"}
          </button>
        </section>

        {/* Statistics Cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-sky-200/70 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-sky-400/10 dark:bg-[#102440]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold">
                      {analyticsLoading ? "..." : stat.value}
                      {stat.suffix && !analyticsLoading && (
                        <span className="ml-1 text-sm font-medium text-slate-500">
                          {stat.suffix}
                        </span>
                      )}
                    </h2>
                  </div>

                  <div className={`shrink-0 rounded-xl p-3 ${stat.background} ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* Weekly Analytics */}
        <section className="mb-8 rounded-2xl border border-sky-200/70 bg-white p-4 shadow-sm dark:border-sky-400/10 dark:bg-[#102440] sm:p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="shrink-0 rounded-xl bg-sky-500/10 p-3 text-sky-500">
                <TrendingUp size={22} />
              </div>

              <div className="min-w-0">
                <h2 className="font-bold sm:text-lg">
                  {bn ? "সাপ্তাহিক অগ্রগতি" : "Weekly Progress"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {bn ? "প্রতিদিনের সম্পন্ন অভ্যাস" : "Daily completed habits"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadAnalytics(true)}
              disabled={analyticsLoading}
              aria-label="Refresh analytics"
              className="shrink-0 rounded-xl border border-sky-500/20 p-2.5 text-sky-600 transition hover:bg-sky-500/10 disabled:opacity-50 dark:text-sky-300"
            >
              <RefreshCw
                size={17}
                className={analyticsLoading ? "animate-spin" : ""}
              />
            </button>
          </div>

          {analyticsLoading ? (
            <p className="py-10 text-center text-sm text-slate-500">
              {bn ? "ডেটা লোড হচ্ছে..." : "Loading analytics..."}
            </p>
          ) : weeklyData.length > 0 ? (
            <div className="flex h-48 items-end justify-between gap-2 sm:gap-5">
              {weeklyData.map((item, index) => {
                const value = Number(item.completed) || 0;
                const height = (value / maxWeeklyValue) * 100;

                const date = new Date(`${item.date}T12:00:00`);

                const dayLabel = date.toLocaleDateString(
                  bn ? "bn-BD" : "en-US",
                  {
                    weekday: "short",
                    timeZone: "Asia/Dhaka",
                  }
                );

                return (
                  <div
                    key={item.date || index}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 sm:text-xs">
                      {value}
                    </span>

                    <div className="flex h-32 w-full items-end justify-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{
                          height: `${Math.max(height, value > 0 ? 8 : 3)}%`,
                        }}
                        transition={{ duration: 0.7, delay: index * 0.05 }}
                        title={`${item.date}: ${value}`}
                        className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-sky-600 to-cyan-400"
                      />
                    </div>

                    <span className="text-[10px] text-slate-500 sm:text-xs">
                      {dayLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-slate-500">
              {bn
                ? "এখনো কোনো সাপ্তাহিক ডেটা নেই।"
                : "No weekly data available yet."}
            </p>
          )}

          {analyticsError && (
            <p role="alert" className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-500">
              {analyticsError}
            </p>
          )}
        </section>

        {/* Habits Section */}
        <section className="rounded-2xl border border-sky-200/70 bg-white p-4 shadow-sm dark:border-sky-400/10 dark:bg-[#102440] sm:p-6">

          <div className="mb-6 flex flex-col gap-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
            <div className="flex items-center gap-3">
              <div className="shrink-0 rounded-xl bg-sky-500/10 p-3 text-sky-500">
                <Activity size={22} />
              </div>

              <div>
                <h2 className="font-bold sm:text-lg">
                  {bn ? "আমার অভ্যাস" : "My Habits"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  {bn ? "তোমার দৈনন্দিন অভ্যাসগুলো" : "Manage your daily habits"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm((previous) => !previous);
                setActionError("");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:shadow-sky-500/30 min-[480px]:w-auto"
            >
              {showForm ? <X size={18} /> : <Plus size={18} />}
              {showForm
                ? (bn ? "বন্ধ করুন" : "Close Form")
                : (bn ? "নতুন অভ্যাস" : "Add Habit")}
            </button>
          </div>

          {/* Add Habit Form */}
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              onSubmit={handleCreateHabit}
              className="mb-6 overflow-hidden rounded-2xl border border-sky-200 p-4 dark:border-sky-400/20 sm:p-5"
            >
              <h3 className="mb-4 font-bold">
                {bn ? "নতুন অভ্যাস তৈরি করো" : "Create a New Habit"}
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_100px]">
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder={bn ? "অভ্যাসের নাম" : "Habit title"}
                  minLength={2}
                  maxLength={100}
                  required
                  className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/20 dark:bg-[#071426]"
                />

                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                  aria-label="Choose habit color"
                  className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-sky-400/20 dark:bg-[#071426]"
                />
              </div>

              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder={bn ? "অভ্যাসের বিবরণ (ঐচ্ছিক)" : "Description (optional)"}
                maxLength={500}
                rows={3}
                className="mt-4 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/20 dark:bg-[#071426]"
              />

              <div className="mt-4 flex flex-col gap-3 min-[420px]:flex-row">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {formLoading
                    ? (bn ? "সংরক্ষণ হচ্ছে..." : "Saving...")
                    : (bn ? "সংরক্ষণ করো" : "Save Habit")}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {bn ? "বাতিল" : "Cancel"}
                </button>
              </div>
            </motion.form>
          )}

          {/* Action Errors */}
          {actionError && (
            <p role="alert" className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500">
              {actionError}
            </p>
          )}

          {habitsError && (
            <p role="alert" className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-500">
              {habitsError}
            </p>
          )}

          {/* Habit List */}
          {habitsLoading ? (
            <div className="py-12 text-center text-slate-500">
              {bn ? "অভ্যাস লোড হচ্ছে..." : "Loading habits..."}
            </div>
          ) : habits.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-sky-300 px-4 py-12 text-center dark:border-sky-400/20">
              <CalendarDays className="mx-auto mb-4 text-sky-500" size={38} />

              <h3 className="font-bold">
                {bn ? "এখনো কোনো অভ্যাস যোগ করোনি" : "No Habits Yet"}
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {bn
                  ? "প্রথম অভ্যাসটি তৈরি করে শুরু করো।"
                  : "Create your first habit to get started."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {habits.map((habit, index) => {
                const completedToday = (habit.checkIns || []).includes(today);
                const isBusy = busyHabitId === habit._id;

                return (
                  <motion.div
                    layout
                    key={habit._id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="min-w-0 rounded-2xl border border-slate-200 p-4 transition hover:border-sky-400 hover:shadow-md dark:border-sky-400/10 dark:bg-[#071b32]/60 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div
                          className="mt-1 h-4 w-4 shrink-0 rounded-full"
                          style={{
                            backgroundColor: habit.color || "#0EA5E9",
                          }}
                        />

                        <div className="min-w-0">
                          <h3 className="break-words font-bold">
                            {habit.title}
                          </h3>

                          <p className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">
                            {habit.description ||
                              (bn ? "কোনো বিবরণ নেই" : "No description")}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(habit._id)}
                        disabled={isBusy}
                        aria-label="Delete habit"
                        title={bn ? "মুছে ফেলুন" : "Delete habit"}
                        className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-700/60 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                      <span
                        className={`flex items-center gap-1.5 text-xs font-semibold ${
                          completedToday
                            ? "text-emerald-500"
                            : "text-amber-500"
                        }`}
                      >
                        {completedToday ? (
                          <CheckCircle2 size={16} />
                        ) : (
                          <Clock size={16} />
                        )}

                        {completedToday
                          ? (bn ? "আজ সম্পন্ন" : "Completed Today")
                          : (bn ? "আজ বাকি" : "Pending Today")}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleCheckIn(habit._id)}
                        disabled={completedToday || isBusy}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500/10 px-3 py-2.5 text-xs font-semibold text-sky-600 transition hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-50 min-[420px]:w-auto dark:text-sky-300"
                      >
                        <Check size={15} />

                        {isBusy
                          ? (bn ? "অপেক্ষা করো..." : "Please wait...")
                          : completedToday
                            ? (bn ? "সম্পন্ন" : "Done")
                            : (bn ? "Check-in" : "Check In")}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-center gap-2 pb-4 text-center text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>Habit Tracker • {today}</span>
          <span>
            {bn
              ? "প্রতিদিন একটু একটু করে এগিয়ে যাও।"
              : "Keep improving, one day at a time."}
          </span>
        </footer>
      </div>
    </main>
  );
};

export default Dashboard;
