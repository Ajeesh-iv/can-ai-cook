import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import LeftSidebar from "./LeftSidebar";
import CommunityFeed from "./CommunityFeed";
import MobileBottomNav, { MobileTab } from "./MobileBottomNav";
import { ArrowLeft, Home, ChevronLeft, ChevronRight, Search, Mic, ChefHat } from "lucide-react";
import UserMenu from "./UserMenu";
import { supabase } from "@/integrations/supabase/client";

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthPage = location.pathname.startsWith("/auth");
  const [activeTab, setActiveTab] = useState<MobileTab>("home");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [recipesToday, setRecipesToday] = useState<number | null>(null);

  useEffect(() => {
    const fetchCount = async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const { count } = await supabase
        .from("recipes")
        .select("*", { count: "exact", head: true })
        .gte("created_at", today.toISOString());
      
      if (count !== null) {
        setRecipesToday(count);
      }
    };
    fetchCount();
  }, []);

  // Auto-switch to "home" tab on mobile if navigating to a specific route
  // while the categories tab (which only shows the sidebar) is active.
  useEffect(() => {
    if (activeTab === "categories" && location.pathname !== "/") {
      setActiveTab("home");
    }
  }, [location.pathname, activeTab]);

  if (isAuthPage) {
    return <Outlet />;
  }

  const showBackButton = location.pathname !== "/";

  return (
    <div 
      className="terminal-bg text-brand-text font-display h-screen w-full selection:bg-brand-lightgreen selection:text-black flex flex-col relative overflow-hidden"
    >
      {/* Top Terminal Status Ticker */}
      <div className="bg-brand-card border-b-2 border-brand-border px-4 py-2 flex justify-between items-center text-[11px] font-mono select-none shrink-0 z-20">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-brand-radar font-bold">
            <span className="w-2 h-2 rounded-full bg-brand-radar animate-ping"></span>
            V3.8.1 ONLINE
          </span>
          <span className="hidden md:inline text-brand-muted">|</span>
          <span className="hidden md:inline text-brand-muted">ZERO-WASTE RADAR: <span className="text-brand-lightgreen font-semibold">ACTIVE</span></span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-brand-cyan hidden sm:inline">{recipesToday !== null ? recipesToday.toLocaleString() : "..."} RECIPES GENERATED TODAY</span>
          <span className="bg-brand-lightgreen text-black font-extrabold px-2 py-0.5 text-[10px] tracking-wider uppercase border border-black shadow-brutal-sm">
            FREE ACCESS
          </span>
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col gap-5 flex-1 h-full overflow-hidden p-4 pt-0">
        
        {/* Header / Navigation */}
        <header className="w-full bg-brand-card border-2 border-brand-border shadow-brutal-sm px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between shrink-0 mt-4 gap-2">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 sm:gap-3 group text-left flex-shrink">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-brand-surface border-2 border-brand-lightgreen shadow-neon-green flex items-center justify-center text-lg sm:text-xl group-hover:rotate-6 transition-transform shrink-0">
              🍳
            </div>
            <div className="min-w-0">
              <span className="text-lg sm:text-2xl font-black tracking-tighter uppercase text-white font-mono truncate block">CAN_AI_COOK</span>
              <div className="text-[7px] sm:text-[9px] font-mono tracking-widest text-brand-cyan uppercase truncate">AI RECIPE GENERATOR</div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 text-brand-text shrink-0">
            <button onClick={() => navigate(-1)} className="hidden sm:flex p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen shadow-brutal-sm neo-press"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => navigate(1)} className="hidden sm:flex p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen shadow-brutal-sm neo-press"><ChevronRight className="w-4 h-4" /></button>
            <UserMenu />
          </div>
        </header>

        {/* MAIN 2-COLUMN WORKSPACE */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start flex-1 overflow-hidden min-h-0 pb-16 lg:pb-0">
          
          {/* Main Content Area */}
          <div className={`${activeTab === "home" || activeTab === "categories" ? "block" : "hidden"} lg:block lg:col-span-9 h-full overflow-y-auto custom-scrollbar pb-2 min-w-0`}>
            <div className="flex flex-col min-h-full gap-6 min-w-0">
              
              {/* Category Nav inside main content */}
              <div className={`${activeTab === "categories" ? "block" : "hidden lg:block"} shrink-0 min-w-0 w-full`}>
                <LeftSidebar />
              </div>

              <div className={`${activeTab === "categories" ? "hidden lg:block" : "block"} flex-grow min-w-0 w-full`}>
                <Outlet />
              </div>
              
              {showBackButton && (
                <div className="flex justify-center mt-8 mb-4 shrink-0">
                  <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-6 py-3 bg-brand-card border-2 border-brand-border text-brand-text hover:border-brand-lightgreen font-mono font-bold transition-all shadow-brutal neo-press"
                  >
                    <ArrowLeft className="w-5 h-5" /> GO BACK_
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className={`${activeTab === "community" ? "block" : "hidden"} lg:block lg:col-span-3 h-full overflow-y-auto custom-scrollbar pb-2`}>
            <CommunityFeed />
          </div>

        </main>
      </div>

      <MobileBottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
