
import api from "./api";

export const createHabit = async (habitData) => {
  return api("/habits", {
    method: "POST",
    body: JSON.stringify(habitData),
  });
};

export const getMyHabits = async () => {
  return api("/habits", {
    method: "GET",
  });
};

export const getSingleHabit = async (habitId) => {
  return api(`/habits/${habitId}`, {
    method: "GET",
  });
};

export const updateHabit = async (habitId, habitData) => {
  return api(`/habits/${habitId}`, {
    method: "PATCH",
    body: JSON.stringify(habitData),
  });
};

export const deleteHabit = async (habitId) => {
  return api(`/habits/${habitId}`, {
    method: "DELETE",
  });
};

export const checkInHabit = async (habitId) => {
  return api(`/habits/${habitId}/check-in`, {
    method: "POST",
  });
};

export const getHabitStreak = async (habitId) => {
  return api(`/habits/${habitId}/streak`, {
    method: "GET",
  });
};
