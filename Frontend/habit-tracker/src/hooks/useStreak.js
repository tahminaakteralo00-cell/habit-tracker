import { useCallback, useEffect, useState } from "react";
import { getHabitStreak } from "../Services/habitService";

const readStreak = (payload) => {
  if (typeof payload === "number") return payload;
  if (!payload || typeof payload !== "object") return null;

  const candidates = [
    payload.currentStreak,
    payload.streak,
    payload.current,
    payload.count,
    payload.data?.currentStreak,
    payload.data?.streak,
    payload.data?.current,
    payload.data?.count,
  ];

  const value = candidates.find((item) => typeof item === "number");
  return value ?? null;
};

export const useStreak = (habitId) => {
  const [streak, setStreak] = useState(null);
  const [loading, setLoading] = useState(Boolean(habitId));
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!habitId) {
      setStreak(null);
      setLoading(false);
      return null;
    }

    try {
      setLoading(true);
      setError("");
      const result = await getHabitStreak(habitId);
      const value = readStreak(result);
      setStreak(value);
      return value;
    } catch (err) {
      setError(err.message || "Could not load streak.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [habitId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { streak, loading, error, refresh };
};

export default useStreak;
