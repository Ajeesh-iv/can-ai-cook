import { useNavigate } from "react-router-dom";

const OAuthFailure = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="bg-card border border-border rounded-xl p-8 text-center max-w-md w-full">
        <h1 className="text-2xl font-bold text-destructive mb-4">Sign in Failed</h1>
        <p className="text-muted-foreground mb-8">
          We couldn't sign you in with Google. Please try again.
        </p>
        <button
          onClick={() => navigate("/auth")}
          className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
};

export default OAuthFailure;
