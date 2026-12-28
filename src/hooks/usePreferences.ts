import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export interface Preferences {
  goal_calories: number;
  goal_protein: number;
  goal_carbs: number;
  goal_fat: number;
  reminder_enabled: boolean;
  reminder_time: string;
}

export const DEFAULT_PREFERENCES: Preferences = {
  goal_calories: 2000,
  goal_protein: 100,
  goal_carbs: 250,
  goal_fat: 70,
  reminder_enabled: false,
  reminder_time: "20:00",
};

export const usePreferences = () => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from("user_preferences")
      .select("goal_calories, goal_protein, goal_carbs, goal_fat, reminder_enabled, reminder_time")
      .eq("user_id", user.$id)
      .maybeSingle();
    if (data) {
      setPreferences({
        goal_calories: Number(data.goal_calories),
        goal_protein: Number(data.goal_protein),
        goal_carbs: Number(data.goal_carbs),
        goal_fat: Number(data.goal_fat),
        reminder_enabled: data.reminder_enabled,
        reminder_time: data.reminder_time,
      });
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (patch: Partial<Preferences>) => {
      if (!user) return { error: new Error("Not signed in") };
      const next = { ...preferences, ...patch };
      setPreferences(next);
      const { error } = await supabase
        .from("user_preferences")
        .upsert({ user_id: user.$id, ...next }, { onConflict: "user_id" });
      return { error };
    },
    [user, preferences]
  );

  return { preferences, loading, save, reload: load };
};
