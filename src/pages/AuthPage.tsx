import { useEffect, useState } from "react";
import { account } from "@/integrations/appwrite/client";
import { OAuthProvider } from "appwrite";
import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const AuthPage = () => {
  const navigate = useNavigate();
  const { signInWithEmail, signUpWithEmail } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    const checkSession = async () => {
      try {
        await account.get();
        // If successful, user is signed in
        navigate("/");
      } catch (e) {
        // Not signed in
        setLoading(false);
      }
    };
    checkSession();
  }, [navigate]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "register") {
        if (!username.trim()) {
          toast.error("Username is required");
          setSubmitting(false);
          return;
        }
        await signUpWithEmail(email, password, username);
        toast.success("Account created successfully!");
      } else {
        await signInWithEmail(email, password);
        toast.success("Welcome back!");
      }
      navigate("/");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  const signInWithGoogle = async () => {
    setSubmitting(true);
    try {
      const success = `${window.location.origin}/auth/success`;
      const failure = `${window.location.origin}/auth/failure`;

      await account.createOAuth2Token(
        OAuthProvider.Google,
        success,
        failure
      );
    } catch (error) {
      console.error(error);
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="w-full min-h-screen flex items-center justify-center"><p className="text-zinc-400">Checking authentication...</p></div>;
  }

  return (
    <div className="w-full font-body flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-3 mb-8 group">
          <div className="bg-brand-lightgreen border-2 border-black p-2 shadow-brutal-sm group-hover:bg-brand-cyan transition-colors">
            <ChefHat className="w-8 h-8 text-black" />
          </div>
          <span className="font-mono text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter drop-shadow-sm">CAN_AI_COOK</span>
        </Link>

        <div className="bg-brand-card border-2 border-brand-border p-8 text-center shadow-brutal relative">
          <div className="absolute -top-3 -right-3 bg-brand-cyan border border-black text-black font-mono font-black text-[10px] px-2 py-0.5 shadow-brutal-sm">
            LOGIN
          </div>
          
          <h1 className="font-mono text-2xl md:text-3xl font-black text-white mb-3 uppercase tracking-tighter">
            {mode === "login" ? "LOGIN" : "SIGN UP"}
          </h1>
          <p className="font-mono text-xs text-brand-muted mb-8 uppercase">
            {mode === "login" 
              ? "ENTER YOUR DETAILS TO LOG IN." 
              : "CREATE A NEW ACCOUNT."}
          </p>

          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-5 text-left mb-8">
            {mode === "register" && (
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider">USERNAME</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan rounded-none"
                  placeholder="CHEF_MASTER_01"
                  required
                />
              </div>
            )}
            
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider">EMAIL ADDRESS</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan rounded-none"
                placeholder="HELLO@EXAMPLE.COM"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider">PASSWORD</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan rounded-none"
                placeholder="••••••••"
                required
                minLength={8}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-cyan text-black border-2 border-black p-3 font-mono font-black uppercase shadow-brutal neo-press flex justify-center items-center gap-2 mt-4 disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <span className="text-black animate-pulse">●</span>}
              {mode === "login" ? "LOG IN" : "SIGN UP"}
            </button>
          </form>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-0.5 bg-brand-border flex-grow"></div>
            <span className="font-mono text-xs font-bold text-brand-muted uppercase">OR CONTINUE WITH</span>
            <div className="h-0.5 bg-brand-border flex-grow"></div>
          </div>

          <button
            onClick={signInWithGoogle}
            disabled={submitting}
            className="w-full bg-white text-black border-2 border-black p-3 font-mono font-black uppercase shadow-brutal neo-press flex justify-center items-center gap-2 mb-8 disabled:opacity-50"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M15.7034 7.91133C14.7554 7.02509 13.4903 6.54228 12.1813 6.56212C9.78605 6.56212 7.75176 8.14611 7.02642 10.279V10.2791C6.64183 11.3968 6.64183 12.6071 7.02642 13.7249H7.02979C7.75849 15.8545 9.78941 17.4385 12.1847 17.4385C13.4211 17.4385 14.4826 17.1285 15.3053 16.5809V16.5787C16.2735 15.9504 16.9348 14.9616 17.1406 13.8439H12.1813V10.3783H20.8414C20.9494 10.9802 21 11.5952 21 12.207C21 14.9443 20.002 17.2586 18.2655 18.826L18.2673 18.8274C16.7458 20.203 14.6576 21 12.1813 21C8.70985 21 5.53527 19.082 3.97666 16.043V16.043C2.67445 13.5 2.67445 10.5039 3.97666 7.96096H3.97668L3.97666 7.96094C5.53527 4.9186 8.70985 3.00061 12.1813 3.00061C14.4619 2.97415 16.6649 3.8141 18.3247 5.34188L15.7034 7.91133Z" fill="currentColor"/>
            </svg>
            CONTINUE WITH GOOGLE
          </button>

          <p className="font-mono text-xs text-brand-muted uppercase">
            {mode === "login" ? "DON'T HAVE AN ACCOUNT? " : "ALREADY HAVE AN ACCOUNT? "}
            <button 
              type="button"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="text-brand-lightgreen font-bold hover:text-brand-cyan transition-colors ml-1"
            >
              {mode === "login" ? "SIGN UP" : "LOG IN"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
