import Habit from "../habits/habit.model.js";
import { getLocalDate } from "../../utils/date.utils.js";
import { calculateStreak } from "../../utils/streak.utils.js";

const shiftDate = (dateString, amount) => {
  const date = new Date(`${dateString}T00:00:00.000Z`);

  date.setUTCDate(date.getUTCDate() + amount);

  return date.toISOString().slice(0, 10);
};

export const getAnalytics = async (user) => {
  const habits = await Habit.find({
    user: user._id,
  });

  const today = getLocalDate(user.timeZone);

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(today, index - 6);

    return {
      date,
      completed: habits.filter((habit) =>
        habit.checkIns.includes(date)
      ).length,
    };
  });

  const month = Array.from({ length: 30 }, (_, index) => {
    const date = shiftDate(today, index - 29);

    return {
      date,
      completed: habits.filter((habit) =>
        habit.checkIns.includes(date)
      ).length,
    };
  });

  const totalCheckIns = habits.reduce(
    (total, habit) => total + habit.checkIns.length,
    0
  );

  const completedToday = habits.filter((habit) =>
    habit.checkIns.includes(today)
  ).length;

  const streaks = habits.map((habit) =>
    calculateStreak(habit.checkIns, today)
  );

  const bestStreak = Math.max(
    0,
    ...streaks.map((item) => item.bestStreak)
  );

  return {
    totalHabits: habits.length,
    totalCheckIns,
    completedToday,
    pendingToday: habits.length - completedToday,
    bestStreak,
    weeklyAnalytics: week,
    monthlyAnalytics: month,
  };
};