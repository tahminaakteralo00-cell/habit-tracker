import { useEffect, useState } from "react";
import { Save, X } from "lucide-react";

const initial = { title: "", description: "", color: "#0EA5E9" };

const HabitForm = ({ initialValue, onSubmit, onCancel, loading = false, language = "en" }) => {
  const bn = language === "bn";
  const [form, setForm] = useState(initial);

  useEffect(() => {
    setForm(initialValue ? {
      title: initialValue.title || "",
      description: initialValue.description || "",
      color: initialValue.color || "#0EA5E9",
    } : initial);
  }, [initialValue]);

  const change = (event) => setForm((old) => ({ ...old, [event.target.name]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ title: form.title.trim(), description: form.description.trim(), color: form.color });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div><label className="mb-2 block text-sm font-semibold">{bn ? "অভ্যাসের নাম" : "Habit title"}</label><input name="title" value={form.title} onChange={change} minLength={2} maxLength={100} required placeholder={bn ? "যেমন: প্রতিদিন বই পড়া" : "e.g. Read every day"} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-sky-500 dark:border-sky-400/15 dark:bg-[#071426]/70" /></div>
      <div><label className="mb-2 block text-sm font-semibold">{bn ? "বিবরণ" : "Description"}</label><textarea name="description" value={form.description} onChange={change} maxLength={500} rows={3} className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-sky-500 dark:border-sky-400/15 dark:bg-[#071426]/70" placeholder={bn ? "অভ্যাস সম্পর্কে লিখুন (ঐচ্ছিক)" : "Add a short description (optional)"} /></div>
      <div><label className="mb-2 block text-sm font-semibold">{bn ? "রং নির্বাচন" : "Choose color"}</label><div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-sky-400/15 dark:bg-[#071426]/70"><input name="color" type="color" value={form.color} onChange={change} className="h-10 w-14 cursor-pointer rounded-lg bg-transparent" /><span className="text-sm text-slate-500">{form.color}</span></div></div>
      <div className="flex flex-col-reverse gap-3 pt-2 min-[420px]:flex-row"><button type="button" onClick={onCancel} disabled={loading} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 dark:border-slate-600 dark:text-slate-300">{bn ? "বাতিল" : "Cancel"}</button><button type="submit" disabled={loading} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 py-3 text-sm font-semibold text-white disabled:opacity-50"><Save size={17} />{loading ? (bn ? "সংরক্ষণ হচ্ছে..." : "Saving...") : (bn ? "সংরক্ষণ করুন" : "Save Habit")}</button></div>
    </form>
  );
};

export default HabitForm;
