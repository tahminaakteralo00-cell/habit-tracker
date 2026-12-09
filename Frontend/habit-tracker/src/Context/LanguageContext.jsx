
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    appName: "Habit Tracker",
    dashboard: "Dashboard",
    habits: "My Habits",
    analytics: "Analytics",
    settings: "Settings",
    profile: "Profile",
    welcome: "Welcome back",
    subtitle: "Build better habits, one day at a time.",
    totalHabits: "Total Habits",
    completedToday: "Completed Today",
    pendingToday: "Pending Today",
    currentStreak: "Current Streak",
    bestStreak: "Best Streak",
    addHabit: "Add New Habit",
    save: "Save",
    cancel: "Cancel",
    logout: "Logout",
    login: "Login",
    register: "Register",
    english: "English",
    bangla: "বাংলা",
  },

  bn: {
    appName: "হ্যাবিট ট্র্যাকার",
    dashboard: "ড্যাশবোর্ড",
    habits: "আমার অভ্যাস",
    analytics: "পরিসংখ্যান",
    settings: "সেটিংস",
    profile: "প্রোফাইল",
    welcome: "স্বাগতম",
    subtitle: "প্রতিদিন ছোট ছোট অভ্যাস গড়ে তুলুন।",
    totalHabits: "মোট অভ্যাস",
    completedToday: "আজ সম্পন্ন",
    pendingToday: "বাকি আছে",
    currentStreak: "বর্তমান স্ট্রিক",
    bestStreak: "সেরা স্ট্রিক",
    addHabit: "নতুন অভ্যাস যোগ করুন",
    save: "সংরক্ষণ",
    cancel: "বাতিল",
    logout: "লগআউট",
    login: "লগইন",
    register: "রেজিস্ট্রেশন",
    english: "English",
    bangla: "বাংলা",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("habit-tracker-language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("habit-tracker-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((previous) => previous === "en" ? "bn" : "en");
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
};
