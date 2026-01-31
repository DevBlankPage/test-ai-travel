"use client";
import { Input } from "@/components/ui/input";
import {
  ChangeEvent,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { ControllerRenderProps, UseFormReturn } from "react-hook-form";
import { formSchemaType } from "@/components/NewPlanForm";
import { MapPin, Loader2 } from "lucide-react";

type PlacesAutoCompleteProps = {
  selectedFromList: boolean;
  setSelectedFromList: Dispatch<SetStateAction<boolean>>;
  form: UseFormReturn<formSchemaType>;
  field: ControllerRenderProps<formSchemaType, "placeName">;
};

type PlacePrediction = {
  description: string;
  place_id: string;
};

// Popular cities fallback when Google API is not available
const POPULAR_CITIES = [
  "Paris, France",
  "Tokyo, Japan",
  "New York, USA",
  "London, UK",
  "Dubai, UAE",
  "Singapore",
  "Rome, Italy",
  "Barcelona, Spain",
  "Amsterdam, Netherlands",
  "Sydney, Australia",
  "Bangkok, Thailand",
  "Istanbul, Turkey",
  "Mumbai, India",
  "Delhi, India",
  "Goa, India",
  "Jaipur, India",
  "Bali, Indonesia",
  "Maldives",
];

const PlacesAutoComplete = ({
  form,
  field,
  selectedFromList,
  setSelectedFromList,
}: PlacesAutoCompleteProps) => {
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoaded, setGoogleLoaded] = useState(false);
  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const isEnglish = (text: string) => /^[A-Za-z0-9\s,.-]+$/.test(text);

  // Load Google Maps script
  useEffect(() => {
    const checkGoogle = () => {
      if (window.google && window.google.maps && window.google.maps.places) {
        autocompleteService.current = new google.maps.places.AutocompleteService();
        setGoogleLoaded(true);
        return true;
      }
      return false;
    };

    // Check if already loaded
    if (checkGoogle()) return;

    // Load Google Maps script
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn("Google Maps API key not found");
      return;
    }

    // Check if script is already being loaded
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
    if (existingScript) {
      const checkInterval = setInterval(() => {
        if (checkGoogle()) {
          clearInterval(checkInterval);
        }
      }, 100);
      return () => clearInterval(checkInterval);
    }

    // Load script
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      checkGoogle();
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, []);

  const handleSelectItem = (
    e: MouseEvent<HTMLLIElement>,
    prediction: PlacePrediction
  ) => {
    e.stopPropagation();
    form.clearErrors("placeName");
    setShowResults(false);
    setSelectedFromList(true);
    form.setValue("placeName", prediction.description);
    setPredictions([]);
  };

  const searchPlaces = useCallback((value: string) => {
    if (!value || value.length < 2) {
      setPredictions([]);
      return;
    }

    // If Google API is not available, use local filtering
    if (!autocompleteService.current || !googleLoaded) {
      const filtered = POPULAR_CITIES.filter((city) =>
        city.toLowerCase().includes(value.toLowerCase())
      ).map((city, i) => ({ description: city, place_id: `local_${i}` }));
      setPredictions(filtered);
      setShowResults(filtered.length > 0);
      return;
    }

    setIsLoading(true);
    autocompleteService.current.getPlacePredictions(
      {
        input: value,
        types: ["(cities)"],
      },
      (results, status) => {
        setIsLoading(false);
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          setPredictions(
            results.map((r) => ({
              description: r.description,
              place_id: r.place_id,
            }))
          );
          setShowResults(true);
        } else {
          // Fallback to local suggestions
          const filtered = POPULAR_CITIES.filter((city) =>
            city.toLowerCase().includes(value.toLowerCase())
          ).map((city, i) => ({ description: city, place_id: `local_${i}` }));
          setPredictions(filtered);
          setShowResults(filtered.length > 0);
        }
      }
    );
  }, [googleLoaded]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.onChange(value);
    setSelectedFromList(false);

    if (!value) {
      setShowResults(false);
      setPredictions([]);
      return;
    }

    if (!isEnglish(value)) {
      form.setError("placeName", {
        message: "This tool supports only english as input as of now.",
        type: "custom",
      });
      return;
    }

    form.clearErrors("placeName");

    // Debounce the API call
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      searchPlaces(value);
    }, 300);
  };

  const handleBlur = () => {
    // Delay hiding results to allow click events
    setTimeout(() => setShowResults(false), 200);
    // Allow manual input
    if (field.value && field.value.length >= 3) {
      setSelectedFromList(true);
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <Input
          type="text"
          placeholder="Type your destination (e.g., Goa, India)"
          onChange={handleSearch}
          onBlur={handleBlur}
          onFocus={() => {
            if (predictions.length > 0) {
              setShowResults(true);
            }
          }}
          value={field.value}
        />
        <div className="absolute right-3 top-0 h-full flex items-center">
          {isLoading ? (
            <Loader2 className="w-5 h-5 text-muted-foreground animate-spin" />
          ) : (
            <MapPin className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </div>

      {showResults && predictions.length > 0 && (
        <div
          className="absolute w-full mt-2 shadow-md rounded-xl p-1 bg-background max-h-80 overflow-auto z-50 border"
          onMouseDown={(e) => e.preventDefault()}
        >
          <p className="text-xs text-muted-foreground px-2 py-1">
            {googleLoaded ? "Suggestions from Google:" : "Popular destinations:"}
          </p>
          <ul
            className="w-full flex flex-col gap-1"
            onMouseDown={(e) => e.preventDefault()}
          >
            {predictions.slice(0, 8).map((prediction) => (
              <li
                className="cursor-pointer flex items-center gap-2
                hover:bg-muted hover:rounded-lg
                px-2 py-2 text-sm"
                onClick={(e) => handleSelectItem(e, prediction)}
                key={prediction.place_id}
              >
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span className="truncate">{prediction.description}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showResults && field.value && field.value.length >= 2 && predictions.length === 0 && !isLoading && (
        <div
          className="absolute w-full mt-2 shadow-md rounded-xl p-3 bg-background z-50 border"
          onMouseDown={(e) => e.preventDefault()}
        >
          <p className="text-sm text-muted-foreground">
            No cities found. Press Tab to use: <strong>{field.value}</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default PlacesAutoComplete;
