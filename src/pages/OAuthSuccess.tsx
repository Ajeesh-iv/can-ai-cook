import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { account } from "@/integrations/appwrite/client";
import { toast } from "sonner";

const OAuthSuccess = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleOAuthSuccess = async () => {
      try {
        const url = new URL(window.location.href);
        const secret = url.searchParams.get("secret");
        const userId = url.searchParams.get("userId");
        
        if (!secret || !userId) {
          throw new Error("Missing OAuth credentials");
        }
        
        await account.createSession(userId, secret);
        window.location.href = "/";
      } catch (err: any) {
        console.error("OAuth Success Error:", err);
        setError(err.message || "Authentication failed.");
        toast.error("Authentication failed");
      }
    };

    handleOAuthSuccess();
  }, [navigate]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="bg-brand-card border-2 border-brand-border p-8 text-center max-w-sm shadow-brutal relative">
          <div className="absolute -top-3 -right-3 bg-red-500 border border-black text-black font-mono font-black text-[10px] px-2 py-0.5 shadow-brutal-sm">
            ERROR_LOG
          </div>
          <h1 className="font-mono text-2xl font-black text-white uppercase tracking-tighter mb-4">AUTH FAILED</h1>
          <p className="font-mono text-xs text-brand-muted uppercase mb-8">{error}</p>
          <button
            onClick={() => navigate("/auth")}
            className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono font-black uppercase text-brand-text shadow-brutal neo-press hover:border-brand-cyan hover:text-brand-cyan transition-colors"
          >
            RETRY INIT
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-brand-card border-2 border-brand-border p-8 text-center max-w-sm shadow-brutal flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-none border-4 border-brand-cyan border-t-transparent animate-spin"></div>
        <p className="font-mono text-xs font-bold text-brand-cyan uppercase">AUTHENTICATING...</p>
      </div>
    </div>
  );
};

export default OAuthSuccess;
