import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { account } from "@/integrations/appwrite/client";
import { ID } from "appwrite";

interface User {
  $id: string;
  name: string;
  email: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  checkSession: () => Promise<void>;
  signOut: () => Promise<void>;
  signInWithEmail: (e: string, p: string) => Promise<void>;
  signUpWithEmail: (e: string, p: string, u: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkSession = async () => {
    try {
      const currentUser = await account.get();
      setUser(currentUser as unknown as User);
      
      // Auto-sync ghost users to Supabase to prevent foreign key constraint failures
      try {
        const { supabase } = await import('@/integrations/supabase/client');
        // We use upsert so it updates or inserts without erroring if they already exist
        // Note: Supabase upsert requires the exact columns or it might fail if we pass missing optional columns.
        await supabase.from('profiles').upsert({
          id: currentUser.$id,
          username: currentUser.name || currentUser.email.split('@')[0] || "Chef",
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.name || 'user'}`
        }, { onConflict: 'id', ignoreDuplicates: true });
      } catch (syncErr) {
        console.warn("Silent profile sync failed", syncErr);
      }
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    await account.createEmailPasswordSession(email, password);
    await checkSession();
  };

  const signUpWithEmail = async (email: string, password: string, username: string) => {
    await account.create(ID.unique(), email, password, username);
    await signInWithEmail(email, password);
    
    // Attempt to register this user in Supabase profiles (best effort if they haven't run migration)
    try {
      const { supabase } = await import('@/integrations/supabase/client');
      const currentUser = await account.get();
      await supabase.from('profiles').insert([{
        id: currentUser.$id,
        username: username,
        avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
      }]);
    } catch (err) {
      console.warn("Supabase profile sync failed (schema might not exist yet)", err);
    }
  };

  const signOut = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
    } catch (e) {
      console.error("Sign out failed", e);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, checkSession, signOut, signInWithEmail, signUpWithEmail }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
