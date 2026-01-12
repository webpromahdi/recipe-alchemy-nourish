import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Star, Trash2, Edit2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RecipeResult } from "@/components/RecipeResult";
import { Skeleton } from "@/components/Skeleton";
import {
  getSavedRecipeById,
  updateSavedRecipe,
  deleteSavedRecipe,
  SavedRecipe,
  APIError,
  isAuthError,
} from "@/lib/api";
import { queryKeys } from "@/lib/queryClient";
import { toast } from "sonner";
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

const SavedRecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [rating, setRating] = useState(0);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Fetch recipe
  const {
    data: recipe,
    isLoading,
    error,
  } = useQuery({
    queryKey: queryKeys.savedRecipe(id!),
    queryFn: () => getSavedRecipeById(id!),
    enabled: !!id,
    retry: (failureCount, error) => {
      if (isAuthError(error)) return false;
      return failureCount < 2;
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: (updates: { notes?: string; rating?: number }) =>
      updateSavedRecipe(id!, updates),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.savedRecipe(id!), data.recipe);
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });
      toast.success("Recipe updated successfully");
      setIsEditingNotes(false);
    },
    onError: (error: Error) => {
      console.error("Update error:", error);
      if (isAuthError(error)) {
        toast.error("Session expired. Please log in again.");
        navigate("/login");
      } else if (error instanceof APIError) {
        toast.error(error.message || "Failed to update recipe");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteSavedRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });
      toast.success("Recipe deleted successfully");
      navigate("/dashboard/saved");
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
    },
  });

  // Initialize notes and rating when recipe loads
  React.useEffect(() => {
    if (recipe) {
      setNotes(recipe.notes || "");
      setRating(recipe.rating || 0);
    }
  }, [recipe]);

  const handleSaveNotes = () => {
    updateMutation.mutate({ notes, rating });
  };

  const handleDelete = () => {
    if (id) {
      deleteMutation.mutate(id);
    }
  };

  const handleRatingClick = (newRating: number) => {
    setRating(newRating);
    updateMutation.mutate({ rating: newRating });
  };

  // Handle auth errors
  if (error && isAuthError(error)) {
    navigate("/login");
    return null;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto pb-20 lg:pb-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <Skeleton className="h-64 w-full rounded-2xl mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-3xl mx-auto pb-20 lg:pb-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard/saved")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Saved Recipes
        </Button>
        <div className="text-center py-16">
          <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <X className="h-8 w-8 text-destructive" />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground mb-2">
            Error Loading Recipe
          </h2>
          <p className="text-muted-foreground mb-4">
            {error instanceof APIError
              ? error.message
              : "Failed to load recipe"}
          </p>
          <Button onClick={() => navigate("/dashboard/saved")}>
            Back to Saved Recipes
          </Button>
        </div>
      </div>
    );
  }

  // No recipe found
  if (!recipe) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto pb-20 lg:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={() => navigate("/dashboard/saved")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Saved Recipes
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>

      {/* Rating Section */}
      <div className="bg-card rounded-xl p-4 mb-6 shadow-soft border border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Your Rating</h3>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleRatingClick(i + 1)}
                  disabled={updateMutation.isPending}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-6 w-6 ${
                      i < rating
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          {recipe.timesCooked !== undefined && recipe.timesCooked > 0 && (
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Times Cooked</p>
              <p className="text-2xl font-bold text-primary">
                {recipe.timesCooked}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Notes Section */}
      <div className="bg-card rounded-xl p-4 mb-6 shadow-soft border border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground">Your Notes</h3>
          {!isEditingNotes ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditingNotes(true)}
            >
              <Edit2 className="h-4 w-4 mr-1" />
              Edit
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setNotes(recipe.notes || "");
                  setIsEditingNotes(false);
                }}
              >
                <X className="h-4 w-4 mr-1" />
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSaveNotes}
                disabled={updateMutation.isPending}
              >
                <Save className="h-4 w-4 mr-1" />
                {updateMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          )}
        </div>
        {isEditingNotes ? (
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your notes, modifications, or cooking tips..."
            className="min-h-[100px]"
          />
        ) : (
          <p className="text-muted-foreground">
            {notes ||
              "No notes yet. Add your thoughts, modifications, or cooking tips!"}
          </p>
        )}
      </div>

      {/* Recipe Details */}
      <RecipeResult
        recipe={recipe}
        onBack={() => navigate("/dashboard/saved")}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Recipe?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{recipe.title}"? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SavedRecipeDetail;
