import {
  createHabit,
  getMyHabits,
  getSingleHabit,
  updateHabit,
  deleteHabit,
  checkInHabit,
  getHabitStreak,
} from "./habit.service.js";

export const create = async (req, res, next) => {
  try {
    const habit = await createHabit(
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Habit created successfully",
      data: habit,
    });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const habits = await getMyHabits(req.user._id);

    res.status(200).json({
      success: true,
      data: habits,
    });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const habit = await getSingleHabit(
      req.user._id,
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: habit,
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const habit = await updateHabit(
      req.user._id,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Habit updated successfully",
      data: habit,
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await deleteHabit(req.user._id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Habit deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const checkIn = async (req, res, next) => {
  try {
    const result = await checkInHabit(
      req.user,
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Daily check-in successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const streak = async (req, res, next) => {
  try {
    const result = await getHabitStreak(
      req.user,
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};