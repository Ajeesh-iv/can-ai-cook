import { useEffect, useRef } from "react";
import { Bell, BellOff } from "lucide-react";
import { toast } from "sonner";
import type { Preferences } from "@/hooks/usePreferences";

interface Props {
  preferences: Preferences;
  save: (patch: Partial<Preferences>) => Promise<{ error: unknown }>;
  loggedToday: boolean;
}

const STORAGE_KEY = "CAN_AI_COOK-last-reminder";

const MealReminder = ({ preferences, save, loggedToday }: Props) => {
  const loggedRef = useRef(loggedToday);
  loggedRef.current = loggedToday;

  useEffect(() => {
    if (!preferences.reminder_enabled) return;

    const check = () => {
      const now = new Date();
      const [h, m] = preferences.reminder_time.split(":").map(Number);
      const today = now.toISOString().slice(0, 10);
      const due = now.getHours() > h || (now.getHours() === h && now.getMinutes() >= m);
      if (!due) return;
      if (localStorage.getItem(STORAGE_KEY) === today) return;
      if (loggedRef.current) return;

      localStorage.setItem(STORAGE_KEY, today);
      const body = "You haven't logged all your meals today. Open your food diary to keep your streak going.";
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        new Notification("Time to log your meals 🍽️", { body });
      } else {
        toast("Time to log your meals 🍽️", { description: body });
      }
    };

    check();
    const id = window.setInterval(check, 60_000);
    return () => window.clearInterval(id);
  }, [preferences.reminder_enabled, preferences.reminder_time]);

  const toggle = async () => {
    if (preferences.reminder_enabled) {
      await save({ reminder_enabled: false });
      toast.success("Daily reminders turned off");
      return;
    }
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      await Notification.requestPermission();
    }
    await save({ reminder_enabled: true });
    localStorage.removeItem(STORAGE_KEY);
    toast.success(
      typeof Notification !== "undefined" && Notification.permission === "granted"
        ? "Daily reminders on — we'll notify you at " + preferences.reminder_time
        : "Reminders on — you'll see an in-app reminder at " + preferences.reminder_time
    );
  };

  return (
    <div className="bg-brand-card border-4 border-brand-black shadow-brutal p-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          {preferences.reminder_enabled ? (
            <Bell className="w-5 h-5 text-brand-lightgreen" />
          ) : (
            <BellOff className="w-5 h-5 text-brand-muted" />
          )}
          <div>
            <p className="font-mono text-sm font-bold text-white uppercase tracking-tighter">Daily logging reminder</p>
            <p className="font-mono text-[10px] font-bold text-brand-muted mt-1 uppercase">
              {preferences.reminder_enabled
                ? `Active — reminds you at ${preferences.reminder_time} if you haven't logged.`
                : "Off — turn it on so you never miss logging a meal."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="time"
            value={preferences.reminder_time}
            onChange={(e) => save({ reminder_time: e.target.value })}
            className="border-2 border-brand-border bg-brand-surface px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-brand-lightgreen"
            aria-label="Reminder time"
          />
          <button
            onClick={toggle}
            className={`px-4 py-2 text-xs font-mono font-black shadow-brutal-sm neo-press uppercase transition-colors border-2 ${
              preferences.reminder_enabled
                ? "bg-brand-surface text-brand-text border-brand-border hover:border-brand-lightgreen"
                : "bg-brand-cyan text-black border-black hover:bg-white"
            }`}
          >
            {preferences.reminder_enabled ? "Turn off" : "Turn on"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MealReminder;
