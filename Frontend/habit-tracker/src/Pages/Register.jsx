
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../Layouts/AuthLayout";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { language } = useLanguage();
  const bn = language === "bn";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    timeZone: "Asia/Dhaka",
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

    if (formData.password.length < 8) {
      setError(bn ? "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।" : "Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(bn ? "পাসওয়ার্ড দুটি মিলছে না।" : "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        timeZone: formData.timeZone,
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
      title={bn ? "অ্যাকাউন্ট তৈরি করুন" : "Create Account"}
      subtitle={
        bn
          ? "আজ থেকেই ভালো অভ্যাস গড়ে তুলুন"
          : "Start building better habits today"
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="mb-2 block text-sm font-semibold">
            {bn ? "আপনার নাম" : "Full Name"}
          </label>

          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500" size={19} />

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={bn ? "আপনার নাম লিখুন" : "Enter your name"}
              autoComplete="name"
              minLength={2}
              maxLength={50}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
            />
          </div>
        </div>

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
              maxLength={254}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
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
              placeholder={bn ? "কমপক্ষে ৮ অক্ষর" : "At least 8 characters"}
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-12 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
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

        <div>
          <label className="mb-2 block text-sm font-semibold">
            {bn ? "পাসওয়ার্ড নিশ্চিত করুন" : "Confirm Password"}
          </label>

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder={bn ? "আবার পাসওয়ার্ড লিখুন" : "Re-enter password"}
            autoComplete="new-password"
            maxLength={72}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-400/15 dark:bg-[#071426]/70"
          />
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
            ? (bn ? "অ্যাকাউন্ট তৈরি হচ্ছে..." : "Creating account...")
            : (bn ? "রেজিস্ট্রেশন করুন" : "Create Account")}

          {!loading && <ArrowRight size={19} />}
        </motion.button>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          {bn ? "আগে থেকেই অ্যাকাউন্ট আছে?" : "Already have an account?"}{" "}
          <Link
            to="/login"
            className="font-semibold text-sky-600 hover:text-cyan-500 dark:text-sky-400"
          >
            {bn ? "লগইন করুন" : "Sign In"}
          </Link>
        </p>

      </form>
    </AuthLayout>
  );
};

export default Register;
