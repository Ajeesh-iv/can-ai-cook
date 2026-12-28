import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { ChefHat, Loader2, Utensils, Trash2, CheckCircle2, AlertTriangle, FileDown, FileText } from "lucide-react";
import NutritionBadge from "@/components/NutritionBadge";
import MacroGoals from "@/components/MacroGoals";
import MealReminder from "@/components/MealReminder";
import { usePreferences } from "@/hooks/usePreferences";
import { exportDiaryCsv, exportDiaryPdf } from "@/lib/diaryExport";

interface FoodLog {
  id: string;
  log_date: string;
  meal_type: string;
  description: string;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  health_rating: string | null;
  verdict: string | null;
  tips: string[];
}

const MEALS = ["breakfast", "lunch", "snack", "dinner"];

const ratingStyles: Record<string, string> = {
  excellent: "bg-primary/10 text-primary",
  good: "bg-primary/10 text-primary",
  average: "bg-accent/20 text-accent-foreground",
  poor: "bg-destructive/10 text-destructive",
};

const FoodDiaryPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [description, setDescription] = useState("");
  const [mealType, setMealType] = useState("breakfast");
  const [saving, setSaving] = useState(false);
  const { preferences, save: savePreferences } = usePreferences();

  const today = new Date().toISOString().slice(0, 10);

  const getStorageKey = () => `food_logs_${user?.id}`;

  const loadLogs = async () => {
    if (!user) return;
    try {
      const data = localStorage.getItem(getStorageKey());
      if (data) {
        const parsed = JSON.parse(data);
        parsed.sort((a: FoodLog, b: FoodLog) => {
          if (a.log_date !== b.log_date) {
            return b.log_date.localeCompare(a.log_date);
          }
          // fallback to ID if no created_at
          return b.id.localeCompare(a.id);
        });
        setLogs(parsed);
      } else {
        setLogs([]);
      }
    } catch (e) {
      console.error("Failed to load logs", e);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) loadLogs();
  }, [user]);

  if (authLoading) {
      <div className="min-h-screen bg-brand-surface flex items-center justify-center font-mono">
        <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
      </div>
  }
  if (!user) return <Navigate to="/auth" replace />;

  const addLog = async () => {
    if (!description.trim()) {
      toast.error("Describe what you ate first.");
      return;
    }
    setSaving(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-food", {
        body: { description: description.trim(), meal_type: mealType },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const newLog: FoodLog = {
        id: Date.now().toString(),
        log_date: today,
        meal_type: mealType,
        description: description.trim(),
        calories: data.calories ?? null,
        protein: data.protein ?? null,
        carbs: data.carbs ?? null,
        fat: data.fat ?? null,
        health_rating: data.health_rating ?? null,
        verdict: data.verdict ?? null,
        tips: data.tips ?? [],
      };

      const newLogs = [newLog, ...logs];
      setLogs(newLogs);
      localStorage.setItem(getStorageKey(), JSON.stringify(newLogs));

      setDescription("");
      toast.success("Meal analysed and saved!");
    } catch (e: any) {
      toast.error("Could not analyse this meal", { description: e?.message || "Please try again." });
    }
    setSaving(false);
  };

  const removeLog = async (id: string) => {
    const newLogs = logs.filter((l) => l.id !== id);
    setLogs(newLogs);
    localStorage.setItem(getStorageKey(), JSON.stringify(newLogs));
  };

  const todaysLogs = logs.filter((l) => l.log_date === today);
  const totals = todaysLogs.reduce(
    (acc, l) => ({
      calories: acc.calories + (l.calories || 0),
      protein: acc.protein + (l.protein || 0),
      carbs: acc.carbs + (l.carbs || 0),
      fat: acc.fat + (l.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="px-6 pt-12 pb-8 max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-black bg-brand-cyan px-3 py-1.5 border-2 border-black font-black hover:bg-white transition-colors text-xs mb-6 shadow-brutal-sm uppercase neo-press">
          <ChefHat className="w-4 h-4" /> RETURN HOME
        </Link>
        <h1 className="font-mono text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">NUTRITION TRACKER</h1>
        <p className="text-brand-text mt-2 max-w-2xl text-sm uppercase">
          LOG YOUR MEALS. OUR AI WILL ASSESS NUTRITION AND CALORIES.
        </p>
      </header>

      <section className="px-6 pb-8 max-w-4xl mx-auto">
        <div className="bg-brand-card border-4 border-brand-black p-6 sm:p-8 shadow-brutal">
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={mealType}
              onChange={(e) => setMealType(e.target.value)}
              className="border-2 border-brand-border bg-brand-surface px-4 py-2.5 text-xs text-brand-text uppercase font-bold focus:outline-none focus:border-brand-cyan transition-colors [&>option]:bg-brand-card"
            >
              {MEALS.map((m) => (
                <option key={m} value={m} className="uppercase">
                  {m}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addLog()}
              placeholder="e.g. 2 CHAPATIS WITH DAL"
              className="flex-1 border-2 border-brand-border bg-brand-surface px-4 py-2.5 text-xs font-bold text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan transition-colors uppercase"
            />
            <button
              onClick={addLog}
              disabled={saving}
              className="flex items-center justify-center gap-2 bg-brand-lightgreen text-black border-2 border-black px-6 py-2.5 text-xs font-black hover:bg-white transition-colors disabled:opacity-50 whitespace-nowrap shadow-brutal-sm neo-press uppercase"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Utensils className="w-4 h-4" />}
              {saving ? "ANALYSING..." : "LOG MEAL"}
            </button>
          </div>

          {todaysLogs.length > 0 && (
            <div className="mt-8 pt-6 border-t-4 border-brand-black">
              <p className="text-sm font-black text-white uppercase tracking-tighter mb-4">TODAY'S METRICS</p>
              <NutritionBadge
                nutrition={{
                  calories: Math.round(totals.calories),
                  protein: Math.round(totals.protein),
                  carbs: Math.round(totals.carbs),
                  fat: Math.round(totals.fat),
                }}
              />
            </div>
          )}
        </div>
      </section>

      <section className="px-6 pb-8 max-w-4xl mx-auto space-y-6">
        <MacroGoals preferences={preferences} save={savePreferences} totals={totals} />
        <MealReminder preferences={preferences} save={savePreferences} loggedToday={todaysLogs.length > 0} />
        <div className="bg-brand-surface border-4 border-brand-black shadow-brutal p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-white uppercase tracking-tighter mb-1">EXPORT DATA</p>
            <p className="text-xs text-brand-text uppercase font-bold">
              DOWNLOAD METRICS WITH AI ANALYSIS.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (!logs.length) return toast.error("Nothing to export yet.");
                exportDiaryCsv(logs);
                toast.success("CSV downloaded");
              }}
              className="inline-flex items-center gap-2 bg-brand-card text-brand-text border-2 border-brand-black px-4 py-2.5 text-xs font-black uppercase hover:text-white hover:border-brand-cyan transition-colors shadow-brutal-sm neo-press"
            >
              <FileDown className="w-4 h-4" /> CSV
            </button>
            <button
              onClick={() => {
                if (!logs.length) return toast.error("Nothing to export yet.");
                if (!exportDiaryPdf(logs)) toast.error("Allow pop-ups to export as PDF.");
              }}
              className="inline-flex items-center gap-2 bg-brand-cyan text-black border-2 border-black px-4 py-2.5 text-xs font-black uppercase hover:bg-white transition-colors shadow-brutal-sm neo-press"
            >
              <FileText className="w-4 h-4" /> PDF
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 max-w-4xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
          </div>
        ) : logs.length === 0 ? (
          <p className="text-brand-text text-sm font-bold uppercase text-center py-12 bg-brand-surface border-4 border-brand-black shadow-brutal">NO LOGS YET. LOG YOUR FIRST MEAL ABOVE.</p>
        ) : (
          <div className="space-y-6">
            {logs.map((log) => (
              <article key={log.id} className="bg-brand-card border-4 border-brand-black shadow-brutal p-6 sm:p-8 transition-all hover:bg-brand-surface">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-black text-brand-muted uppercase tracking-tighter mb-2 bg-brand-black inline-block px-2 py-1">
                      {log.log_date} · {log.meal_type}
                    </p>
                    <h2 className="font-mono text-xl font-black text-white uppercase tracking-tighter">{log.description}</h2>
                  </div>
                  <button onClick={() => removeLog(log.id)} aria-label="Delete entry" className="p-2 bg-brand-surface border-2 border-transparent hover:border-black hover:bg-red-500 transition-colors text-brand-text hover:text-white shadow-brutal-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {log.health_rating && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1.5 mt-4 uppercase border-2 shadow-brutal-sm ${
                      log.health_rating === 'poor' ? 'bg-red-500 text-black border-black' : 
                      log.health_rating === 'average' ? 'bg-yellow-400 text-black border-black' : 
                      'bg-brand-cyan text-black border-black'
                    }`}
                  >
                    {log.health_rating === "poor" ? (
                      <AlertTriangle className="w-3 h-3" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3" />
                    )}
                    {log.health_rating}
                  </span>
                )}

                {log.calories !== null && (
                  <div className="mt-5">
                    <NutritionBadge
                      nutrition={{
                        calories: log.calories ?? 0,
                        protein: log.protein ?? 0,
                        carbs: log.carbs ?? 0,
                        fat: log.fat ?? 0,
                      }}
                    />
                  </div>
                )}

                {log.verdict && <p className="text-xs text-brand-text font-bold uppercase mt-5 leading-relaxed bg-brand-surface p-4 border-2 border-brand-border shadow-brutal-sm">{log.verdict}</p>}

                {log.tips?.length > 0 && (
                  <ul className="text-xs text-brand-text font-bold uppercase mt-4 space-y-2 pl-2 border-l-4 border-brand-border">
                    {log.tips.map((tip, i) => (
                      <li key={i} className="pl-3 relative before:content-['>'] before:absolute before:left-[-6px] before:top-[0px] before:text-brand-cyan before:font-black">{tip}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default FoodDiaryPage;
