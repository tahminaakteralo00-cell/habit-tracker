
import { motion } from "framer-motion";
import Navbar from "../Components/Navbar";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen overflow-hidden bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-65px)] items-center justify-center overflow-hidden px-4 py-12">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-sky-400/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10 w-full max-w-md rounded-3xl border border-sky-200/70 bg-white/90 p-7 shadow-2xl shadow-sky-900/5 backdrop-blur-xl dark:border-sky-400/10 dark:bg-[#102440]/90 sm:p-9"
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-2xl font-bold text-white shadow-lg shadow-sky-500/25">
              ✓
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              {title}
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>

          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default AuthLayout;
