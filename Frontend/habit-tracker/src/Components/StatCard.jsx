import { motion } from "framer-motion";

const StatCard = ({ title, value = 0, icon: Icon, tone = "sky", suffix = "" }) => {
  const tones = {
    sky: "bg-sky-500/10 text-sky-500",
    emerald: "bg-emerald-500/10 text-emerald-500",
    amber: "bg-amber-500/10 text-amber-500",
    orange: "bg-orange-500/10 text-orange-500",
    violet: "bg-violet-500/10 text-violet-500",
  };

  return (
    <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-sky-400/10 dark:bg-[#102440]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-extrabold">{value}<span className="ml-1 text-xs font-semibold text-slate-500">{suffix}</span></p>
        </div>
        {Icon && <div className={`rounded-xl p-3 ${tones[tone] || tones.sky}`}><Icon size={23} /></div>}
      </div>
    </motion.article>
  );
};

export default StatCard;
