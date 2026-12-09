
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  Flame,
  Target,
  X,
  Save,
  CalendarCheck,
  RefreshCw,
} from "lucide-react";

import Navbar from "../Components/Navbar";
import { useHabits } from "../Context/HabitContext";
import { useLanguage } from "../Context/LanguageContext";
import { getHabitStreak } from "../Services/habitService";

const getToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
};

const getCurrentStreak = (data) => {
  if (typeof data === "number") return data;

  if (typeof data === "object" && data !== null) {
    const value =
      data.currentStreak ??
      data.streak ??
      data.current ??
      data.count;

    if (typeof value === "number") return value;
  }

  return null;
};

const Habits = () => {
  const {
    habits,
    loading,
    error,
    addHabit,
    editHabit,
    removeHabit,
    checkIn,
    refreshHabits,
  } = useHabits();

  const { language } = useLanguage();
  const bn = language === "bn";

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    color: "#0EA5E9",
  });

  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState("");
  const [pageError, setPageError] = useState("");
  const [streaks, setStreaks] = useState({});

  const today = getToday();

  // Load streak information
  useEffect(() => {
    let cancelled = false;

    const loadStreaks = async () => {
      if (!habits.length) {
        setStreaks({});
        return;
      }

      const results = await Promise.all(
        habits.map(async (habit) => {
          try {
            const result = await getHabitStreak(habit._id);

            return [
              habit._id,
              getCurrentStreak(result?.data),
            ];
          } catch {
            return [habit._id, null];
          }
        })
      );

      if (!cancelled) {
        setStreaks(Object.fromEntries(results));
      }
    };

    loadStreaks();

    return () => {
      cancelled = true;
    };
  }, [habits]);

  const filteredHabits = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) return habits;

    return habits.filter((habit) =>
      `${habit.title || ""} ${habit.description || ""}`
        .toLowerCase()
        .includes(searchText)
    );
  }, [habits, search]);

  const completedCount = habits.filter((habit) =>
    (habit.checkIns || []).includes(today)
  ).length;

  const openAddForm = () => {
    setEditingHabit(null);
    setFormData({
      title: "",
      description: "",
      color: "#0EA5E9",
    });
    setPageError("");
    setShowForm(true);
  };

  const openEditForm = (habit) => {
    setEditingHabit(habit);
    setFormData({
      title: habit.title || "",
      description: habit.description || "",
      color: habit.color || "#0EA5E9",
    });
    setPageError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingHabit(null);
    setFormData({
      title: "",
      description: "",
      color: "#0EA5E9",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setPageError("");

    if (formData.title.trim().length < 2) {
      setPageError(
        bn
          ? "Habit-এর নাম কমপক্ষে ২ অক্ষরের হতে হবে।"
          : "Habit title must contain at least 2 characters."
      );
      return;
    }

    try {
      setSaving(true);

      const habitData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        color: formData.color,
      };

      if (editingHabit) {
        await editHabit(editingHabit._id, habitData);
      } else {
        await addHabit(habitData);
      }

      closeForm();
    } catch (err) {
      setPageError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCheckIn = async (habit) => {
    setPageError("");

    try {
      setActionId(habit._id);
      await checkIn(habit._id);
    } catch (err) {
      setPageError(err.message);
    } finally {
      setActionId("");
    }
  };

  const handleDelete = async (habit) => {
    const confirmed = window.confirm(
      bn
        ? `"${habit.title}" Habit-টি Delete করতে চাও?`
        : `Are you sure you want to delete "${habit.title}"?`
    );

    if (!confirmed) return;

    setPageError("");

    try {
      setActionId(habit._id);
      await removeHabit(habit._id);
    } catch (err) {
      setPageError(err.message);
    } finally {
      setActionId("");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
              <Target size={18} />
              {bn ? "অভ্যাস পরিচালনা" : "HABIT MANAGEMENT"}
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              {bn ? "আমার অভ্যাস" : "My Habits"}
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {bn
                ? "আপনার প্রতিদিনের অভ্যাসগুলো পরিচালনা করুন।"
                : "Manage your daily habits in one place."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => refreshHabits().catch((err) => setPageError(err.message))}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-4 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 disabled:opacity-50 dark:text-sky-300"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              {bn ? "রিফ্রেশ" : "Refresh"}
            </button>

            <button
              type="button"
              onClick={openAddForm}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.02]"
            >
              <Plus size={18} />
              {bn ? "নতুন Habit" : "Add Habit"}
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-sky-400/10 dark:bg-[#102440]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                <Target size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {bn ? "মোট Habit" : "Total Habits"}
                </p>
                <p className="text-2xl font-bold">{habits.length}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-sky-400/10 dark:bg-[#102440]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {bn ? "আজ সম্পন্ন" : "Completed Today"}
                </p>
                <p className="text-2xl font-bold">{completedCount}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-white p-5 dark:border-sky-400/10 dark:bg-[#102440]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                <Flame size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {bn ? "আজ বাকি" : "Pending Today"}
                </p>
                <p className="text-2xl font-bold">
                  {Math.max(0, habits.length - completedCount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-xl">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={bn ? "Habit খুঁজুন..." : "Search habits..."}
              className="w-full rounded-xl border border-sky-100 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10 dark:border-sky-400/10 dark:bg-[#102440]"
            />
          </div>
        </div>

        {/* Errors */}
        {(pageError || error) && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
          >
            {pageError || error}
          </div>
        )}

        {/* Habit List */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="h-11 w-11 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
          </div>
        ) : filteredHabits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-sky-300 bg-white px-5 py-16 text-center dark:border-sky-400/20 dark:bg-[#102440]">
            <Target size={42} className="mx-auto mb-4 text-sky-400" />

            <h2 className="text-xl font-bold">
              {search
                ? bn ? "কোনো Habit পাওয়া যায়নি" : "No habits found"
                : bn ? "এখনো কোনো Habit নেই" : "No habits yet"}
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {search
                ? bn ? "অন্য নামে Search করে দেখুন।" : "Try searching with another name."
                : bn ? "নতুন Habit তৈরি করে শুরু করুন।" : "Create your first habit to get started."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openAddForm}
                className="mt-5 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                <Plus size={17} className="mr-1 inline" />
                {bn ? "Habit তৈরি করুন" : "Create Habit"}
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredHabits.map((habit, index) => {
              const isCompleted = (habit.checkIns || []).includes(today);
              const isBusy = actionId === habit._id;
              const streak = streaks[habit._id];

              return (
                <motion.article
                  key={habit._id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-sky-400/10 dark:bg-[#102440]"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="h-11 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: habit.color || "#0EA5E9" }}
                      />

                      <div className="min-w-0">
                        <h2 className="break-words text-lg font-bold">
                          {habit.title}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {bn ? "অভ্যাস" : "Habit"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {isCompleted
                        ? bn ? "সম্পন্ন" : "Completed"
                        : bn ? "বাকি" : "Pending"}
                    </span>
                  </div>

                  <p className="mb-5 min-h-10 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {habit.description ||
                      (bn ? "কোনো Description নেই।" : "No description provided.")}
                  </p>

                  <div className="mb-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-sky-500/5 p-3 dark:bg-[#071426]/60">
                      <div className="mb-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Flame size={15} className="text-orange-500" />
                        {bn ? "বর্তমান Streak" : "Current Streak"}
                      </div>
                      <p className="font-bold">
                        {streak === null || streak === undefined
                          ? "—"
                          : `${streak} ${bn ? "দিন" : "days"}`}
                      </p>
                    </div>

                    <div className="rounded-xl bg-sky-500/5 p-3 dark:bg-[#071426]/60">
                      <div className="mb-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <CalendarCheck size={15} className="text-sky-500" />
                        {bn ? "মোট Check-in" : "Total Check-ins"}
                      </div>
                      <p className="font-bold">
                        {(habit.checkIns || []).length}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCheckIn(habit)}
                    disabled={isCompleted || isBusy}
                    className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 size={18} />
                    {isBusy
                      ? bn ? "অপেক্ষা করুন..." : "Please wait..."
                      : isCompleted
                        ? bn ? "আজ সম্পন্ন হয়েছে" : "Completed Today"
                        : bn ? "Check In করুন" : "Check In"}
                  </button>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => openEditForm(habit)}
                      disabled={isBusy}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-500/20 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/10 disabled:opacity-50 dark:text-sky-300"
                    >
                      <Pencil size={16} />
                      {bn ? "Edit" : "Edit"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(habit)}
                      disabled={isBusy}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/20 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-500/10 disabled:opacity-50 dark:text-red-400"
                    >
                      <Trash2 size={16} />
                      {bn ? "Delete" : "Delete"}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="my-auto w-full max-w-lg rounded-2xl border border-sky-100 bg-white p-6 shadow-2xl dark:border-sky-400/10 dark:bg-[#102440]"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">
                {editingHabit
                  ? bn ? "Habit Edit করুন" : "Edit Habit"
                  : bn ? "নতুন Habit তৈরি করুন" : "Create New Habit"}
              </h2>

              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-700"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {bn ? "Habit-এর নাম" : "Habit Title"}
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  required
                  placeholder={bn ? "যেমন: Daily Reading" : "e.g. Daily Reading"}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10 dark:border-sky-400/15 dark:bg-[#071426]/70"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {bn ? "Description" : "Description"}
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  maxLength={500}
                  rows={3}
                  placeholder={bn ? "Habit সম্পর্কে কিছু লিখুন..." : "Write a short description..."}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/10 dark:border-sky-400/15 dark:bg-[#071426]/70"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  {bn ? "Habit-এর Color" : "Habit Color"}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-sky-400/15 dark:bg-[#071426]/70">
                  <input
                    type="color"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    className="h-10 w-14 cursor-pointer rounded-lg border-0 bg-transparent"
                  />

                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {formData.color}
                  </span>
                </div>
              </div>

              {pageError && (
                <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
                  {pageError}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {bn ? "বাতিল" : "Cancel"}
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
                >
                  <Save size={17} />
                  {saving
                    ? bn ? "সংরক্ষণ হচ্ছে..." : "Saving..."
                    : editingHabit
                      ? bn ? "আপডেট করুন" : "Update Habit"
                      : bn ? "তৈরি করুন" : "Create Habit"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Habits;
