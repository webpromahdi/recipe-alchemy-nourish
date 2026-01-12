import { QueryClient } from "@tanstack/react-query";
import { APIError, isAuthError } from "./api";

/**
 * Configure React Query client with proper defaults
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data refetch configuration
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: (failureCount, error) => {
        // Don't retry on auth errors
        if (isAuthError(error)) {
          return false;
        }
        // Retry up to 2 times for other errors
        return failureCount < 2;
      },
    },
    mutations: {
      // Don't retry mutations by default
      retry: false,
      onError: (error) => {
        // Log errors for debugging
        console.error("Mutation error:", error);

        // Handle auth errors globally
        if (isAuthError(error)) {
          // Auth error - user will be redirected to login
          // The AuthContext will handle the redirect
        }
      },
    },
  },
});

/**
 * Query keys for consistent cache management
 */
export const queryKeys = {
  // Saved recipes
  savedRecipes: ["savedRecipes"] as const,
  savedRecipe: (id: string) => ["savedRecipes", id] as const,

  // Recipe generation
  generateRecipe: ["generateRecipe"] as const,
} as const;
