const ProgressRing = ({ value = 0, size = 112, stroke = 10, label = "Progress" }) => {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeValue / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} className="fill-none stroke-slate-200 dark:stroke-slate-700" />
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="fill-none stroke-sky-500 transition-all duration-700" />
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-extrabold">{safeValue}%</p>
        <p className="text-[10px] text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  );
};

export default ProgressRing;
