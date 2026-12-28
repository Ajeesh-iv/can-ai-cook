import { useEffect, useState } from "react";
import { Target, Save } from "lucide-react";
import { toast } from "sonner";
import type { Preferences } from "@/hooks/usePreferences";

interface Totals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface Props {
  preferences: Preferences;
  save: (patch: Partial<Preferences>) => Promise<{ error: unknown }>;
  totals: Totals;
}

const FIELDS: { key: keyof Preferences; label: string; unit: string; totalKey: keyof Totals }[] = [
  { key: "goal_calories", label: "Calories", unit: "kcal", totalKey: "calories" },
  { key: "goal_protein", label: "Protein", unit: "g", totalKey: "protein" },
  { key: "goal_carbs", label: "Carbs", unit: "g", totalKey: "carbs" },
  { key: "goal_fat", label: "Fat", unit: "g", totalKey: "fat" },
];

const MacroGoals = ({ preferences, save, totals }: Props) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(preferences);

  useEffect(() => setDraft(preferences), [preferences]);

  const persist = async () => {
    const { error } = await save({
      goal_calories: Number(draft.goal_calories) || 0,
      goal_protein: Number(draft.goal_protein) || 0,
      goal_carbs: Number(draft.goal_carbs) || 0,
      goal_fat: Number(draft.goal_fat) || 0,
    });
    if (error) return toast.error("Could not save your goals");
    toast.success("Daily goals updated");
    setEditing(false);
  };

  return (
    <div className="bg-brand-card border-4 border-brand-black shadow-brutal p-6">
      <div className="flex items-center justify-between mb-6 border-b-2 border-brand-border pb-4">
        <div className="flex items-center gap-3">
          <Target className="w-5 h-5 text-brand-lightgreen" />
          <p className="font-mono text-sm font-bold text-white uppercase tracking-tighter">Daily macro goals</p>
        </div>
        {editing ? (
          <button
            onClick={persist}
            className="flex items-center gap-2 bg-brand-lightgreen text-black border-2 border-black px-4 py-2 text-xs font-mono font-black shadow-brutal-sm neo-press uppercase"
          >
            <Save className="w-4 h-4" /> Save
          </button>
        ) : (
          <button onClick={() => setEditing(true)} className="text-xs font-mono font-bold text-brand-lightgreen hover:underline uppercase">
            Edit goals
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {FIELDS.map(({ key, label, unit, totalKey }) => {
          const goal = Number(preferences[key]) || 0;
          const value = Math.round(totals[totalKey]);
          const pct = goal > 0 ? Math.min(100, Math.round((value / goal) * 100)) : 0;
          const over = goal > 0 && value > goal;
          return (
            <div key={key}>
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-mono text-xs font-bold text-brand-muted uppercase">{label}</span>
                {editing ? (
                  <input
                    type="number"
                    min={0}
                    value={draft[key] as number}
                    onChange={(e) => setDraft({ ...draft, [key]: e.target.value } as Preferences)}
                    className="w-20 border-2 border-brand-border bg-brand-surface px-2 py-1 font-mono text-xs text-white focus:outline-none focus:border-brand-lightgreen"
                    aria-label={`${label} goal`}
                  />
                ) : (
                  <span className="font-mono text-xs font-bold text-white">
                    {value} / {goal} {unit}
                  </span>
                )}
              </div>
              <div className="h-3 border-2 border-brand-border bg-brand-surface overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                <div
                  className={`h-full transition-all ${over ? "bg-red-500" : "bg-brand-lightgreen"}`}
                  style={{ width: `${goal > 0 ? Math.min(100, (value / goal) * 100) : 0}%` }}
                />
              </div>
              <p className={`font-mono text-[10px] mt-1.5 font-bold uppercase ${over ? "text-red-500" : "text-brand-muted"}`}>
                {goal === 0 ? "No goal set" : over ? `${value - goal} ${unit} over goal` : `${pct}% of goal`}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MacroGoals;
