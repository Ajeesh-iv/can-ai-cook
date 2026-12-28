import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { account } from "@/integrations/appwrite/client";
import { useAuth } from "@/hooks/useAuth";
import { ChefHat, LogOut } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, checkSession, signOut } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        await account.get();
        await checkSession(); // Update AuthContext state
        setLoading(false);
      } catch (e) {
        navigate("/auth");
      }
    };
    init();
  }, [navigate, checkSession]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  if (loading || !user) {
    return <div className="w-full flex items-center justify-center py-32"><p className="text-zinc-400 font-bold">Loading dashboard...</p></div>;
  }

  return (
    <div className="w-full font-mono p-6 pb-24 h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8 pb-4 border-b-4 border-brand-black">
          <Link to="/" className="flex items-center gap-2 text-black bg-brand-cyan hover:bg-white font-black transition-colors text-xs px-3 py-1.5 border-2 border-black shadow-brutal-sm uppercase neo-press">
            <ChefHat className="w-4 h-4" />
            <span>RETURN_HOME</span>
          </Link>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 text-xs font-black text-black uppercase bg-red-500 border-2 border-black hover:bg-white transition-colors shadow-brutal-sm neo-press"
          >
            <LogOut className="w-4 h-4" />
            LOG OUT
          </button>
        </header>
        
        <main>
          <div className="bg-brand-card border-4 border-brand-black p-8 md:p-12 shadow-brutal relative">
            <div className="absolute top-0 right-0 bg-brand-lightgreen text-black border-l-4 border-b-4 border-black px-3 py-1 font-black text-xs uppercase shadow-brutal-sm">
              SESSION_ACTIVE
            </div>
            <h1 className="text-3xl font-mono font-black text-white mb-4 uppercase tracking-tighter">
              WELCOME_BACK, <br/><span className="text-brand-cyan text-4xl">{user.name || user.email || "CHEF"}</span>!
            </h1>
            <p className="text-brand-text text-sm font-bold uppercase">
              PRIVATE DASHBOARD INITIALIZED. AUTHENTICATION ESTABLISHED VIA APPWRITE OAUTH.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
