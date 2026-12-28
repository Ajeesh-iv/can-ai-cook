import { Heart } from "lucide-react";
import type { FavoriteItem } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  item: FavoriteItem;
  isFavorite: boolean;
  onToggle: (item: FavoriteItem) => void;
}

const FavoriteButton = ({ item, isFavorite, onToggle }: FavoriteButtonProps) => (
  <button
    onClick={(e) => {
      e.stopPropagation();
      onToggle(item);
    }}
    className="flex-shrink-0 p-1.5 rounded-full hover:bg-muted transition-colors"
    title={isFavorite ? "Remove from favorites" : "Add to favorites"}
  >
    <Heart
      className={`w-5 h-5 transition-colors ${
        isFavorite ? "fill-primary text-primary" : "text-muted-foreground"
      }`}
    />
  </button>
);

export default FavoriteButton;
