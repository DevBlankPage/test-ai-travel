"use client";
import { Input } from "@/components/ui/input";
import { ChangeEvent, useState } from "react";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Search, MapPin } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

type LocationAutoCompletePropType = {
  planId: string;
  addNewPlaceToTopPlaces: (lat: number, lng: number, placeName: string) => void;
};

const LocationAutoComplete = ({ planId, addNewPlaceToTopPlaces }: LocationAutoCompletePropType) => {
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const updatePlaceToVisit = useMutation(api.plan.updatePlaceToVisit);

  const handleAddPlace = async () => {
    if (!searchQuery.trim()) {
      toast({
        description: "Please enter a place name",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    const { dismiss } = toast({
      description: `Adding "${searchQuery}"...`,
    });

    try {
      // Use approximate coordinates (will be refined by AI/backend)
      // For demo purposes, using center coordinates
      const lat = 0;
      const lng = 0;

      await updatePlaceToVisit({
        placeName: searchQuery,
        lat,
        lng,
        planId: planId as Id<"plan">,
      });

      dismiss();
      addNewPlaceToTopPlaces(lat, lng, searchQuery);
      setSearchQuery("");

      toast({
        description: `"${searchQuery}" added to your places!`,
      });
    } catch (error) {
      dismiss();
      toast({
        description: "Failed to add place. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddPlace();
    }
  };

  return (
    <div className="relative">
      <div className="relative flex gap-2">
        <Input
          disabled={isSaving}
          type="text"
          className="font-light h-12"
          placeholder="Type a place name and press Enter"
          onChange={handleSearch}
          onKeyDown={handleKeyDown}
          value={searchQuery}
        />
        <div
          onClick={handleAddPlace}
          role="button"
          tabIndex={0}
          className={`px-4 h-12 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2 cursor-pointer select-none ${isSaving || !searchQuery.trim() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
        >
          <MapPin className="w-4 h-4" />
          Add
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-1">
        Type any place name (e.g., "Eiffel Tower" or "Central Park")
      </p>
    </div>
  );
};

export default LocationAutoComplete;
