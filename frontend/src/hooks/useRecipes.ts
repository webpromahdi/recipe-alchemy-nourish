import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  generateRecipe,
  saveRecipe,
  getSavedRecipes,
  getSavedRecipeById,
  updateSavedRecipe,
  deleteSavedRecipe,
  RecipeGenerationParams,
  SaveRecipeRequest,
  UpdateRecipeRequest,
  SavedRecipe,
  APIError,
  isAuthError,
} from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';

/**
 * Hook for generating recipes
 */
export function useGenerateRecipe() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: generateRecipe,
    onError: (error: Error) => {
      console.error('Recipe generation error:', error);
      
      if (isAuthError(error)) {
        toast.error('Session expired. Please log in again.');
        navigate('/login');
      } else if (error instanceof APIError) {
        toast.error(error.message || 'Failed to generate recipe');
      } else {
        toast.error('An unexpected error occurred');
      }
    },
  });
}

/**
 * Hook for saving a recipe
 */
export function useSaveRecipe() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveRecipe,
    onSuccess: () => {
      // Invalidate saved recipes cache
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });
      toast.success('Recipe saved to your collection!');
    },
    onError: (error: Error) => {
      console.error('Recipe save error:', error);
      
      if (isAuthError(error)) {
        toast.error('Session expired. Please log in again.');
        navigate('/login');
      } else if (error instanceof APIError) {
        toast.error(error.message || 'Failed to save recipe');
      } else {
        toast.error('An unexpected error occurred');
      }
    },
  });
}

/**
 * Hook for fetching all saved recipes
 */
export function useSavedRecipes() {
  const navigate = useNavigate();

  return useQuery({
    queryKey: queryKeys.savedRecipes,
    queryFn: getSavedRecipes,
    retry: (failureCount, error) => {
      if (isAuthError(error)) {
        navigate('/login');
        return false;
      }
      return failureCount < 2;
    },
  });
}

/**
 * Hook for fetching a single saved recipe
 */
export function useSavedRecipe(id: string) {
  const navigate = useNavigate();

  return useQuery({
    queryKey: queryKeys.savedRecipe(id),
    queryFn: () => getSavedRecipeById(id),
    enabled: !!id,
    retry: (failureCount, error) => {
      if (isAuthError(error)) {
        navigate('/login');
        return false;
      }
      return failureCount < 2;
    },
  });
}

/**
 * Hook for updating a saved recipe
 */
export function useUpdateRecipe(id: string) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: UpdateRecipeRequest) => updateSavedRecipe(id, updates),
    onSuccess: (data) => {
      // Update cache
      queryClient.setQueryData(queryKeys.savedRecipe(id), data.recipe);
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });
      toast.success('Recipe updated successfully');
    },
    onError: (error: Error) => {
      console.error('Recipe update error:', error);
      
      if (isAuthError(error)) {
        toast.error('Session expired. Please log in again.');
        navigate('/login');
      } else if (error instanceof APIError) {
        toast.error(error.message || 'Failed to update recipe');
      } else {
        toast.error('An unexpected error occurred');
      }
    },
  });
}

/**
 * Hook for deleting a saved recipe
 */
export function useDeleteRecipe() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSavedRecipe,
    onSuccess: (_, deletedId) => {
      // Update cache optimistically
      queryClient.setQueryData<SavedRecipe[]>(queryKeys.savedRecipes, (old) => 
        old ? old.filter((recipe) => recipe.id !== deletedId) : []
      );
      queryClient.invalidateQueries({ queryKey: queryKeys.savedRecipes });
      toast.success('Recipe deleted successfully');
    },
    onError: (error: Error) => {
      console.error('Recipe delete error:', error);
      
      if (isAuthError(error)) {
        toast.error('Session expired. Please log in again.');
        navigate('/login');
      } else if (error instanceof APIError) {
        toast.error(error.message || 'Failed to delete recipe');
      } else {
        toast.error('An unexpected error occurred');
      }
    },
  });
}
