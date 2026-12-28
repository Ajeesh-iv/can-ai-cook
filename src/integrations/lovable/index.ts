// Authentication modified to use Appwrite
import { account } from "../appwrite/client";
import { OAuthProvider } from "appwrite";

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

export const lovable = {
  auth: {
    signInWithOAuth: async (provider: "google" | "apple" | "microsoft" | "lovable", opts?: SignInOptions) => {
      try {
        let appwriteProvider: OAuthProvider;
        switch (provider) {
          case "google":
            appwriteProvider = OAuthProvider.Google;
            break;
          case "apple":
            appwriteProvider = OAuthProvider.Apple;
            break;
          case "microsoft":
            appwriteProvider = OAuthProvider.Microsoft;
            break;
          default:
            appwriteProvider = OAuthProvider.Google;
        }

        account.createOAuth2Session(
          appwriteProvider,
          opts?.redirect_uri || window.location.origin,
          opts?.redirect_uri || window.location.origin
        );
        return { redirected: true, error: null };
      } catch (e) {
        return { error: e instanceof Error ? e : new Error(String(e)) };
      }
    },
  },
};
