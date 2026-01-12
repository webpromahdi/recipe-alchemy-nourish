import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { Badge } from "@/components/Badge";
import { GeneratingLoader } from "@/components/Loader";
import { Sparkles, X } from "lucide-react";
import {
  foodPreferences,
  allergies,
  deficiencies,
  cuisineTypes,
} from "@/data/mockData";
import { RecipeGenerationParams } from "@/lib/api";

interface RecipeFormProps {
  onGenerate: (params: RecipeGenerationParams) => void;
  isGenerating: boolean;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({
  onGenerate,
  isGenerating,
}) => {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [selectedDeficiency, setSelectedDeficiency] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("");

  const togglePreference = (id: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleAllergy = (id: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    const params: RecipeGenerationParams = {
      dietaryPreferences: selectedPreferences,
      allergies: selectedAllergies,
      nutritionalFocus: selectedDeficiency || undefined,
      cuisineType: selectedCuisine || undefined,
    };

    onGenerate(params);
  };

  if (isGenerating) {
    return <GeneratingLoader />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Food Preferences */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          Dietary Preferences
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {foodPreferences.map((pref) => (
            <button
              key={pref.id}
              type="button"
              onClick={() => togglePreference(pref.id)}
              aria-pressed={selectedPreferences.includes(pref.id)}
              aria-label={`${pref.label} dietary preference`}
              className={cn(
                "p-4 rounded-xl border-2 transition-all duration-200",
                "flex flex-col items-center gap-2 text-center",
                selectedPreferences.includes(pref.id)
                  ? "border-primary bg-primary/5 shadow-soft"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <span className="text-2xl" aria-hidden="true">
                {pref.icon}
              </span>
              <span className="text-sm font-medium text-foreground">
                {pref.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Allergies */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          Allergies & Intolerances
        </h3>
        <div className="flex flex-wrap gap-2">
          {allergies.map((allergy) => (
            <button
              key={allergy.id}
              type="button"
              onClick={() => toggleAllergy(allergy.id)}
              aria-pressed={selectedAllergies.includes(allergy.id)}
              aria-label={`Exclude ${allergy.label}`}
              className={cn(
                "px-4 py-2 rounded-full border transition-all duration-200",
                selectedAllergies.includes(allergy.id)
                  ? "border-destructive bg-destructive/10 text-destructive"
                  : "border-border hover:border-muted-foreground text-muted-foreground hover:text-foreground"
              )}
            >
              {selectedAllergies.includes(allergy.id) && (
                <X className="h-3 w-3 inline mr-1" aria-hidden="true" />
              )}
              {allergy.label}
            </button>
          ))}
        </div>
        {selectedAllergies.length > 0 && (
          <p className="text-sm text-muted-foreground mt-2">
            Recipes will exclude:{" "}
            {selectedAllergies
              .map((id) => allergies.find((a) => a.id === id)?.label)
              .join(", ")}
          </p>
        )}
      </div>

      {/* Nutritional Needs */}
      <div>
        <Select
          label="Nutritional Focus"
          options={deficiencies.map((d) => ({ value: d.id, label: d.label }))}
          value={selectedDeficiency}
          onChange={setSelectedDeficiency}
          placeholder="Select if you have any deficiency"
        />
      </div>

      {/* Cuisine Type */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          Preferred Cuisine
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cuisineTypes.map((cuisine) => (
            <button
              key={cuisine.id}
              onClick={() => setSelectedCuisine(cuisine.id)}
              className={cn(
                "p-4 rounded-xl border-2 transition-all duration-200",
                "flex flex-col items-center gap-2 text-center",
                selectedCuisine === cuisine.id
                  ? "border-primary bg-primary/5 shadow-soft"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <span className="text-2xl">{cuisine.image}</span>
              <span className="text-sm font-medium text-foreground">
                {cuisine.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="pt-4">
        <Button
          onClick={handleGenerate}
          variant="hero"
          size="xl"
          className="w-full"
          disabled={isGenerating}
        >
          <Sparkles className="h-5 w-5" />
          Generate Recipe
        </Button>
        <p className="text-center text-sm text-muted-foreground mt-3">
          Our AI will create a personalized recipe based on your preferences
        </p>
      </div>
    </div>
  );
};
