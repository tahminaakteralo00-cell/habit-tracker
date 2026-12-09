
import { z } from "zod";

import Habit from "./habit.model.js";
import appError from "../../utils/appError.js";
import { getLocalDate } from "../../utils/date.utils.js";
import { calculateStreak } from "../../utils/streak.utils.js";

const createHabitSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().max(500).optional(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
});

const updateHabitSchema = createHabitSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0);

export const createHabit = async (userId, data) => {
  const result = createHabitSchema.safeParse(data);

  if (!result.success) {
    throw appError("Invalid habit data", 400);
  }

  const habit = await Habit.create({
    ...result.data,
    user: userId,
  });

  return habit;
};

export const getMyHabits = async (userId) => {
  return Habit.find({ user: userId }).sort({
    createdAt: -1,
  });
};

export const getSingleHabit = async (userId, habitId) => {
  const habit = await Habit.findOne({
    _id: habitId,
    user: userId,
  });

  if (!habit) {
    throw appError("Habit not found", 404);
  }

  return habit;
};

export const updateHabit = async (
  userId,
  habitId,
  data
) => {
  const result = updateHabitSchema.safeParse(data);

  if (!result.success) {
    throw appError("Invalid update data", 400);
  }

  const habit = await Habit.findOneAndUpdate(
    {
      _id: habitId,
      user: userId,
    },
    {
      $set: result.data,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!habit) {
    throw appError("Habit not found", 404);
  }

  return habit;
};

export const deleteHabit = async (userId, habitId) => {
  const habit = await Habit.findOneAndDelete({
    _id: habitId,
    user: userId,
  });

  if (!habit) {
    throw appError("Habit not found", 404);
  }

  return habit;
};

// Daily Check-in
export const checkInHabit = async (user, habitId) => {
  const today = getLocalDate(user.timeZone);

  const result = await Habit.updateOne(
    {
      _id: habitId,
      user: user._id,
      checkIns: { $ne: today },
    },
    {
      $addToSet: {
        checkIns: today,
      },
    }
  );

  // Habit পাওয়া না গেলে অথবা আজ Check-in করা থাকলে
  if (result.matchedCount === 0) {
    const habitExists = await Habit.exists({
      _id: habitId,
      user: user._id,
    });

    if (!habitExists) {
      throw appError("Habit not found", 404);
    }

    throw appError("Already checked in today", 409);
  }

  const habit = await Habit.findOne({
    _id: habitId,
    user: user._id,
  });

  return {
    habit,
    streak: calculateStreak(habit.checkIns, today),
  };
};

// Get Habit Streak
export const getHabitStreak = async (user, habitId) => {
  const habit = await getSingleHabit(user._id, habitId);

  const today = getLocalDate(user.timeZone);

  return {
    habitId: habit._id,
    title: habit.title,
    ...calculateStreak(habit.checkIns, today),
  };
};
