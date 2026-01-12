import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, Trash2, Eye, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/Skeleton";
import {
  getSavedRecipes,
  deleteSavedRecipe,
  SavedRecipe,
  APIError,
  isAuthError,
} from "@/lib/api";
import { queryKeys } from "@/lib/queryClient";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import recipeBowl from "@/assets/recipe-bowl.jpg";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const SavedRecipes: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [recipeToDelete, setRecipeToDelete] = useState<string | null>(null);

  // Fetch saved recipes
  const {
    data: savedRecipes = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: queryKeys.savedRecipes,
    queryFn: getSavedRecipes,
    retry: (failureCount, error) => {
      if (isAuthError(error)) return false;
      return failureCount < 2;
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteSavedRecipe,
    onSuccess: (_, deletedId) => {
      // Remove from cache optimistically
      queryClient.setQueryData<SavedRecipe[]>(queryKeys.savedRecipes, (old) =>
        old ? old.filter((recipe) => recipe.id !== deletedId) : []
      );

      // Also invalidate to ensure fresh data
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });

      toast.success("Recipe deleted successfully");
      setRecipeToDelete(null);
    },
    onError: (error: Error) => {
      console.error("Delete error:", error);
      if (isAuthError(error)) {
        toast.error("Session expired. Please log in again.");
        navigate("/login");
      } else if (error instanceof APIError) {
        toast.error(error.message || "Failed to delete recipe");
      } else {
        toast.error("An unexpected error occurred");
      }
      setRecipeToDelete(null);
    },
  });

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  // Handle auth errors
  if (error && isAuthError(error)) {
    navigate("/login");
    return null;
  }

  return (
    <div className="pb-20 lg:pb-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Saved Recipes
        </h1>
        <p className="text-muted-foreground">
          Your collection of favorite healthy recipes
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-card rounded-2xl overflow-hidden shadow-card border border-border/50"
            >
              <Skeleton className="w-full h-40" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-9 flex-1" />
                  <Skeleton className="h-9 w-9" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !isAuthError(error) && (
        <div className="text-center py-16">
          <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <Trash2 className="h-8 w-8 text-destructive" />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground mb-2">
            Error Loading Recipes
          </h2>
          <p className="text-muted-foreground mb-4">
            {error instanceof APIError
              ? error.message
              : "Failed to load saved recipes"}
          </p>
          <Button
            onClick={() =>
              queryClient.invalidateQueries({
                queryKey: queryKeys.savedRecipes,
              })
            }
          >
            Try Again
          </Button>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && savedRecipes.length === 0 && (
        <div className="text-center py-16">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-xl font-semibold text-foreground mb-2">
            No saved recipes yet
          </h2>
          <p className="text-muted-foreground mb-4">
            Generate recipes and save your favorites here!
          </p>
          <Button onClick={() => navigate("/dashboard/generate")}>
            Generate Your First Recipe
          </Button>
        </div>
      )}

      {/* Recipes Grid */}
      {!isLoading && !error && savedRecipes.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 card-hover"
            >
              <div className="relative">
                <img
                  src={recipe.imageUrl || recipeBowl}
                  alt={recipe.title}
                  className="w-full h-40 object-cover"
                />
                <button
                  className="absolute top-3 right-3 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
                  onClick={() => setRecipeToDelete(recipe.id)}
                >
                  <Heart className="h-5 w-5 text-destructive fill-destructive" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1 line-clamp-2">
                  {recipe.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {recipe.cuisine && `${recipe.cuisine} • `}
                  {recipe.prepTime} • {recipe.calories} cal
                </p>
                {recipe.rating && (
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < recipe.rating!
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                )}
                {recipe.notes && (
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2 italic">
                    "{recipe.notes}"
                  </p>
                )}
                <div className="flex gap-2">
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    onClick={() => navigate(`/dashboard/recipe/${recipe.id}`)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Recipe
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => setRecipeToDelete(recipe.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!recipeToDelete}
        onOpenChange={(open) => !open && setRecipeToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Recipe?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this recipe? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => recipeToDelete && handleDelete(recipeToDelete)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SavedRecipes;
