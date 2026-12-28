import { List, Home, Users } from "lucide-react";

export type MobileTab = "categories" | "home" | "community";

interface MobileBottomNavProps {
  activeTab: MobileTab;
  setActiveTab: (tab: MobileTab) => void;
}

export default function MobileBottomNav({ activeTab, setActiveTab }: MobileBottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-brand-card border-t-4 border-brand-black flex items-center justify-around p-2 z-50 lg:hidden shadow-[0_-5px_0_rgba(0,0,0,1)]">
      <button 
        onClick={() => setActiveTab("categories")}
        className={`flex flex-col items-center gap-1 p-2 font-mono transition-colors ${activeTab === "categories" ? "text-black bg-brand-lightgreen border-2 border-black shadow-brutal-sm" : "text-brand-text bg-brand-surface border-2 border-brand-border"}`}
      >
        <List className="w-5 h-5" />
        <span className="text-[9px] font-bold uppercase tracking-wider">REPOS</span>
      </button>

      <button 
        onClick={() => setActiveTab("home")}
        className={`flex flex-col items-center gap-1 p-2 font-mono transition-colors ${activeTab === "home" ? "text-black bg-brand-cyan border-2 border-black shadow-brutal-sm" : "text-brand-text bg-brand-surface border-2 border-brand-border"}`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[9px] font-bold uppercase tracking-wider">CORE</span>
      </button>

      <button 
        onClick={() => setActiveTab("community")}
        className={`flex flex-col items-center gap-1 p-2 font-mono transition-colors ${activeTab === "community" ? "text-black bg-brand-radar border-2 border-black shadow-brutal-sm" : "text-brand-text bg-brand-surface border-2 border-brand-border"}`}
      >
        <Users className="w-5 h-5" />
        <span className="text-[9px] font-bold uppercase tracking-wider">COMM</span>
      </button>
    </div>
  );
}
