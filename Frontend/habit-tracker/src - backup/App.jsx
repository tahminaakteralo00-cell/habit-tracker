
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { ThemeProvider } from "./Context/ThemeContext";
import { LanguageProvider } from "./Context/LanguageContext";
import { AuthProvider, useAuth } from "./Context/AuthContext";
import { HabitProvider } from "./Context/HabitContext";

import Navbar from "./Components/Navbar";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";
import Habits from "./Pages/Habits";

import "./App.css";

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-50 dark:bg-[#071426]">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" />
    </div>
  );
}

function Home() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <LoadingScreen />;

  return (
    <main className="min-h-screen bg-sky-50 text-slate-900 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 text-center">

        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-10 -right-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-5 py-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
            Build Better Habits
          </div>

          <h1 className="text-4xl font-extrabold text-sky-700 dark:text-sky-400 sm:text-6xl">
            Habit Tracker
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-slate-600 dark:text-slate-400">
            Build Better Habits, One Day at a Time.
            Track your progress and maintain your streaks.
          </p>

          <div className="mx-auto mt-8 h-1.5 w-36 rounded-full bg-gradient-to-r from-sky-500 to-cyan-300" />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {user ? (
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="rounded-xl bg-sky-600 px-8 py-3 font-semibold text-white transition hover:bg-sky-700"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="rounded-xl bg-sky-600 px-8 py-3 font-semibold text-white transition hover:bg-sky-700"
                >
                  Get Started
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="rounded-xl border border-sky-500 px-8 py-3 font-semibold text-sky-600 transition hover:bg-sky-500/10 dark:text-sky-300"
                >
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return user ? <Navigate to="/dashboard" replace /> : children;
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/habits"
        element={
          <ProtectedRoute>
            <Habits />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <HabitProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </HabitProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
