import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RecipeForm } from "@/components/RecipeForm";
import { RecipeResult } from "@/components/RecipeResult";
import {
  generateRecipe,
  saveRecipe,
  Recipe,
  RecipeGenerationParams,
  APIError,
  isAuthError,
} from "@/lib/api";
import { queryKeys } from "@/lib/queryClient";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const GenerateRecipe: React.FC = () => {
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const generateMutation = useMutation({
    mutationFn: generateRecipe,
    onSuccess: (data) => {
      setGeneratedRecipe(data.recipe);
      toast.success("Recipe generated successfully!");
    },
    onError: (error: Error) => {
      console.error("Recipe generation error:", error);

      if (isAuthError(error)) {
        toast.error("Session expired. Please log in again.");
        navigate("/login");
      } else if (error instanceof APIError) {
        toast.error(error.message || "Failed to generate recipe");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  const saveMutation = useMutation({
    mutationFn: saveRecipe,
    onSuccess: () => {
      // Invalidate savedRecipes query to refresh the list
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });

      toast.success("Recipe saved to your collection!");
      if (generatedRecipe) {
        setGeneratedRecipe({ ...generatedRecipe, isSaved: true });
      }
    },
    onError: (error: Error) => {
      console.error("Recipe save error:", error);

      if (isAuthError(error)) {
        toast.error("Session expired. Please log in again.");
        navigate("/login");
      } else if (error instanceof APIError) {
        toast.error(error.message || "Failed to save recipe");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  const handleGenerate = (params: RecipeGenerationParams) => {
    generateMutation.mutate(params);
  };

  const handleSaveRecipe = (recipe: Recipe) => {
    saveMutation.mutate({ recipe });
  };

  const handleBack = () => {
    setGeneratedRecipe(null);
    generateMutation.reset();
  };

  return (
    <div className="max-w-3xl mx-auto pb-20 lg:pb-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
          {generatedRecipe ? "Your Recipe" : "Generate a Recipe"}
        </h1>
        <p className="text-muted-foreground">
          {generatedRecipe
            ? "Here's your personalized healthy recipe!"
            : "Tell us about your preferences and we'll create the perfect recipe for you."}
        </p>
      </div>

      {generatedRecipe ? (
        <RecipeResult
          recipe={generatedRecipe}
          onBack={handleBack}
          onSave={handleSaveRecipe}
          isSaving={saveMutation.isPending}
        />
      ) : (
        <RecipeForm
          onGenerate={handleGenerate}
          isGenerating={generateMutation.isPending}
        />
      )}
    </div>
  );
};

export default GenerateRecipe;
