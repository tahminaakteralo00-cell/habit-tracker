
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

import {
  createHabit as createHabitAPI,
  getMyHabits,
  updateHabit as updateHabitAPI,
  deleteHabit as deleteHabitAPI,
  checkInHabit as checkInHabitAPI,
} from "../Services/habitService";

const HabitContext = createContext(null);

export const HabitProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();

  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refreshHabits = useCallback(async () => {
    if (!user) {
      setHabits([]);
      return [];
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getMyHabits();

      const habitList = Array.isArray(result.data)
        ? result.data
        : [];

      setHabits(habitList);

      return habitList;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setHabits([]);
      setError(null);
      return;
    }

    refreshHabits().catch(() => {});
  }, [user, authLoading, refreshHabits]);

  const addHabit = async (habitData) => {
    const result = await createHabitAPI(habitData);
    await refreshHabits();
    return result.data;
  };

  const editHabit = async (habitId, habitData) => {
    const result = await updateHabitAPI(habitId, habitData);
    await refreshHabits();
    return result.data;
  };

  const removeHabit = async (habitId) => {
    const result = await deleteHabitAPI(habitId);

    setHabits((previous) =>
      previous.filter((habit) => habit._id !== habitId)
    );

    return result;
  };

  const checkIn = async (habitId) => {
    const result = await checkInHabitAPI(habitId);

    await refreshHabits();

    return result.data;
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        loading,
        error,
        refreshHabits,
        addHabit,
        editHabit,
        removeHabit,
        checkIn,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);

  if (!context) {
    throw new Error("useHabits must be used inside HabitProvider");
  }

  return context;
};
