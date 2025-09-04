import type { WeatherData } from "@/api/types";
import { useFavorites } from "@/hooks/useFavorites";
import { Button } from "./ui/button";
import { Star } from "lucide-react";
import { toast } from "sonner";

interface FavoriteButtonProps {
  data: WeatherData;
}

const FavoriteButton = ({ data }: FavoriteButtonProps) => {
  const { addToFavorites, isFavorites, removeFavorites } = useFavorites();
  const isCurrentlyFavorites = isFavorites(data.coord.lat, data.coord.lon);

  const handleToggleFavorite = () => {
    if (isCurrentlyFavorites) {
      removeFavorites.mutate(`${data.coord.lat}-${data.coord.lon}`);
      toast.error(`Removed ${data.name} from Favorites`);
    } else {
      addToFavorites.mutate({
        name: data.name,
        lat: data.coord.lat,
        lon: data.coord.lon,
        country: data.sys.country,
      });
      toast.success(`Added ${data.name} to Favorites`)
    }
  };

  return (
    <Button
      variant={isCurrentlyFavorites ? "default" : "outline"}
      onClick={handleToggleFavorite}
      size={"icon"}
      className={
        isCurrentlyFavorites ? "bg-yellow-500 hover:bg-yellow-600" : ""
      }
    >
      <Star
        className={`h-4 w-4 ${isCurrentlyFavorites ? "fill-current" : ""}`}
      />
    </Button>
  );
};

export default FavoriteButton;
