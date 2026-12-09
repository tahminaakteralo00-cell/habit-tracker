import { getLocalDate } from "../Utils/dateUtils";

const HeatmapCalendar = ({ checkIns = [], language = "en", days = 35 }) => {
  const bn = language === "bn";
  const completed = new Set(checkIns);
  const today = getLocalDate();
  const dates = Array.from({ length: days }, (_, index) => {
    const date = new Date(`${today}T12:00:00`);
    date.setDate(date.getDate() - (days - 1 - index));
    return date.toISOString().slice(0, 10);
  });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3"><p className="text-sm font-semibold">{bn ? "সাম্প্রতিক Check-in" : "Recent check-ins"}</p><p className="text-xs text-slate-500">{completed.size} {bn ? "দিন সম্পন্ন" : "active days"}</p></div>
      <div className="grid grid-cols-7 gap-2 sm:grid-cols-10">
        {dates.map((date) => {
          const done = completed.has(date);
          return <div key={date} title={date} className={`aspect-square rounded-md border ${done ? "border-emerald-500/20 bg-emerald-500" : "border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"}`} />;
        })}
      </div>
      <div className="mt-3 flex items-center justify-end gap-2 text-[11px] text-slate-500"><span>{bn ? "কম" : "Less"}</span><span className="h-3 w-3 rounded-sm bg-slate-200 dark:bg-slate-700" /><span className="h-3 w-3 rounded-sm bg-emerald-500" /><span>{bn ? "বেশি" : "More"}</span></div>
    </div>
  );
};

export default HeatmapCalendar;
