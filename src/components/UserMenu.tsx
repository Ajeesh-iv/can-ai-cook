import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { LogIn, LogOut, Calendar, ShoppingCart, NotebookPen, Refrigerator, Home } from "lucide-react";

const UserMenu = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="flex justify-center items-center gap-1 sm:gap-3 w-full">
      <Link
        to="/"
        className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
        title="Home"
      >
        <Home className="w-4 h-4 sm:w-5 sm:h-5" />
      </Link>
      {user ? (
        <>
          <Link
            to="/profile"
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
            title="My Profile"
          >
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || "User"}`} 
              alt="Profile" 
              className="w-4 h-4 sm:w-5 sm:h-5 object-cover"
            />
          </Link>
          <Link
            to="/meal-planner"
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
            title="Meal Planner"
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <Link
            to="/food-diary"
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
            title="Daily Food Diary"
          >
            <NotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <Link
            to="/pantry"
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
            title="My Pantry"
          >
            <Refrigerator className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <Link
            to="/shopping-list"
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text"
            title="Shopping List"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <button
            onClick={signOut}
            className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:bg-red-500 hover:text-white shadow-brutal-sm neo-press transition-colors text-brand-muted"
            title={`Sign out (${user.email})`}
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      ) : (
        <Link
          to="/auth"
          className="p-1.5 sm:p-2 bg-brand-surface border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen shadow-brutal-sm neo-press transition-colors text-brand-text flex items-center gap-2"
          title="Sign in"
        >
          <span className="font-mono text-[10px] sm:text-xs font-bold uppercase hidden sm:block">SIGN_IN</span>
          <LogIn className="w-4 h-4 sm:w-5 sm:h-5" />
        </Link>
      )}
    </div>
  );
};

export default UserMenu;
