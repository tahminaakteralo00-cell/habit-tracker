
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

import AuthLayout from "../Layouts/AuthLayout";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { language } = useLanguage();
  const bn = language === "bn";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError(bn ? "সব তথ্য পূরণ করুন।" : "Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await login({
        email: formData.email.trim(),
        password: formData.password,
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={bn ? "আবার স্বাগতম" : "Welcome Back"}
      subtitle={
        bn
          ? "আপনার অভ্যাসের যাত্রা চালিয়ে যান"
          : "Continue your journey towards better habits"
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-semibold">
            {bn ? "ইমেইল ঠিকানা" : "Email Address"}
          </label>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500" size={19} />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            {bn ? "পাসওয়ার্ড" : "Password"}
          </label>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={bn ? "পাসওয়ার্ড লিখুন" : "Enter your password"}
              autoComplete="current-password"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-500"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? (bn ? "লগইন হচ্ছে..." : "Signing in...")
            : (bn ? "লগইন করুন" : "Sign In")}

          {!loading && <ArrowRight size={19} />}
        </motion.button>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          {bn ? "অ্যাকাউন্ট নেই?" : "Don't have an account?"}{" "}
          <Link
            to="/register"
            className="font-semibold text-sky-600 hover:text-cyan-500 dark:text-sky-400"
          >
            {bn ? "রেজিস্ট্রেশন করুন" : "Create Account"}
          </Link>
        </p>

      </form>
    </AuthLayout>
  );
};

export default Login;
