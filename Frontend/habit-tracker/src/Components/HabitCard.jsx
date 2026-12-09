import { motion } from "framer-motion";
import { Check, CheckCircle2, Clock, Flame, Pencil, Trash2 } from "lucide-react";

const HabitCard = ({ habit, completed = false, streak = null, busy = false, onCheckIn, onEdit, onDelete, language = "en" }) => {
  const bn = language === "bn";

  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-sky-400/10 dark:bg-[#102440]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-1 h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: habit.color || "#0EA5E9" }} />
          <div className="min-w-0">
            <h3 className="break-words font-bold">{habit.title}</h3>
            <p className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">{habit.description || (bn ? "কোনো বিবরণ নেই" : "No description")}</p>
          </div>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${completed ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{completed ? (bn ? "সম্পন্ন" : "Done") : (bn ? "বাকি" : "Pending")}</span>
      </div>

      <div className="my-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#071426]/70"><p className="mb-1 flex items-center gap-1 text-xs text-slate-500"><Flame size={14} className="text-orange-500" />{bn ? "Streak" : "Current streak"}</p><p className="font-bold">{streak ?? "—"} {bn ? "দিন" : "days"}</p></div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#071426]/70"><p className="mb-1 flex items-center gap-1 text-xs text-slate-500"><CheckCircle2 size={14} className="text-sky-500" />{bn ? "Check-in" : "Check-ins"}</p><p className="font-bold">{habit.checkIns?.length || 0}</p></div>
      </div>

      <button type="button" onClick={onCheckIn} disabled={completed || busy} className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50">
        {completed ? <CheckCircle2 size={17} /> : <Check size={17} />}
        {busy ? (bn ? "অপেক্ষা করুন..." : "Please wait...") : completed ? (bn ? "আজ সম্পন্ন" : "Completed Today") : (bn ? "Check-in করুন" : "Check In")}
      </button>

      <div className="flex gap-3">
        <button type="button" onClick={onEdit} disabled={busy} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-500/20 py-2.5 text-sm font-semibold text-sky-600 hover:bg-sky-500/10 disabled:opacity-50 dark:text-sky-300"><Pencil size={15} />{bn ? "Edit" : "Edit"}</button>
        <button type="button" onClick={onDelete} disabled={busy} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/20 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-500/10 disabled:opacity-50"><Trash2 size={15} />{bn ? "Delete" : "Delete"}</button>
      </div>
    </motion.article>
  );
};

export default HabitCard;
