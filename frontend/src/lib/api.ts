import { auth } from "./firebase";
import { z } from "zod";

// ============================================================================
// API Configuration
// ============================================================================

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// ============================================================================
// Types (matching FRONTEND_DATA_MODELS.ts)
// ============================================================================

export interface Recipe {
  id: string;
  userId?: string;
  title: string;
  subtitle?: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  calories: number;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
  cuisine?: string;
  imageUrl?: string;
  nutrition: {
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
    sodium?: string;
    sugar?: string;
    saturatedFat?: string;
    cholesterol?: string;
  };
  ingredients: Array<{ amount: string; item: string; id?: string }>;
  dressingIngredients?: Array<{ amount: string; item: string; id?: string }>;
  steps: Array<{
    number: number;
    title: string;
    description: string;
    tip?: string;
    duration?: string;
    imageUrl?: string;
  }>;
  shoppingList: Array<{ category: string; items: string[] }>;
  youtubeId?: string;
  videoUrl?: string;
  createdAt: Date;
  updatedAt?: Date;
  isSaved?: boolean;
  isGenerated?: boolean;
  generationParams?: RecipeGenerationParams;
}

export interface RecipeGenerationParams {
  dietaryPreferences: string[];
  allergies: string[];
  nutritionalFocus?: string;
  cuisineType?: string;
  maxPrepTime?: number;
  maxCookTime?: number;
  maxCalories?: number;
  servings?: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  availableIngredients?: string[];
  excludeIngredients?: string[];
  mealType?: "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Dessert";
  userId?: string;
}

export interface SavedRecipe extends Recipe {
  savedAt: Date;
  notes?: string;
  rating?: number;
  lastCooked?: Date;
  timesCooked?: number;
}

// Backend response types (MongoDB uses _id and generationId)
interface BackendRecipeResponse {
  _id?: string;
  generationId?: string;
  [key: string]: unknown;
}

// ============================================================================
// Validation Schemas
// ============================================================================

const recipeGenerationParamsSchema = z.object({
  dietaryPreferences: z.array(z.string()),
  allergies: z.array(z.string()),
  nutritionalFocus: z.string().optional(),
  cuisineType: z.string().optional(),
  maxPrepTime: z.number().optional(),
  maxCookTime: z.number().optional(),
  maxCalories: z.number().optional(),
  servings: z.number().optional(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]).optional(),
  availableIngredients: z.array(z.string()).optional(),
  excludeIngredients: z.array(z.string()).optional(),
  mealType: z
    .enum(["Breakfast", "Lunch", "Dinner", "Snack", "Dessert"])
    .optional(),
});

const saveRecipeSchema = z.object({
  recipeId: z.string(),
  notes: z.string().max(1000).optional(),
  rating: z.number().min(1).max(5).optional(),
});

const updateRecipeSchema = z.object({
  notes: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  lastCooked: z.string().optional(),
});

// ============================================================================
// API Error Handling
// ============================================================================

export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public details?: unknown
  ) {
    super(message);
    this.name = "APIError";
  }
}

// ============================================================================
// Authentication Helper
// ============================================================================

/**
 * Get Firebase ID token for authenticated requests
 */
async function getAuthToken(): Promise<string> {
  const user = auth.currentUser;

  if (!user) {
    throw new APIError("Not authenticated. Please log in.", 401);
  }

  try {
    const token = await user.getIdToken();
    return token;
  } catch (error) {
    console.error("Error getting Firebase token:", error);
    throw new APIError("Failed to authenticate. Please log in again.", 401);
  }
}

// ============================================================================
// HTTP Client
// ============================================================================

/**
 * Make authenticated API request
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    // Get Firebase token
    const token = await getAuthToken();

    // Prepare headers
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    };

    // Make request
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Handle non-OK responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      // Extract error message from various possible formats
      const errorMessage =
        errorData.error?.message || // Backend format: { error: { message: '...' } }
        errorData.message ||
        errorData.error ||
        (typeof errorData === "string" ? errorData : null) ||
        `Request failed with status ${response.status}`;

      console.error("API Error:", errorMessage, "Full error:", errorData);
      throw new APIError(errorMessage, response.status, errorData);
    }

    // Parse and return JSON response
    const data = await response.json();
    return data as T;
  } catch (error) {
    // Re-throw APIErrors
    if (error instanceof APIError) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new APIError("Network error. Please check your connection.", 0);
    }

    // Handle other errors
    console.error("API request error:", error);
    throw new APIError("An unexpected error occurred.", 500, error);
  }
}

// ============================================================================
// Recipe Generation API
// ============================================================================

export interface GenerateRecipeResponse {
  recipe: Recipe;
  generationId?: string;
}

/**
 * Generate a new recipe based on user preferences
 */
export async function generateRecipe(
  params: RecipeGenerationParams
): Promise<GenerateRecipeResponse> {
  // Validate params
  const validatedParams = recipeGenerationParamsSchema.parse(params);

  const response = await apiRequest<{
    success?: boolean;
    data?: Recipe;
    recipe?: Recipe;
    message?: string;
  }>("/api/recipes/generate", {
    method: "POST",
    body: JSON.stringify(validatedParams),
  });

  // Handle backend response format: { success, data: {...}, message }
  const recipe = response.data || response.recipe;

  if (!recipe) {
    throw new APIError("Invalid response format from server", 500);
  }

  // Ensure all required array fields exist
  recipe.tags = recipe.tags || [];
  recipe.ingredients = recipe.ingredients || [];
  recipe.steps = recipe.steps || [];
  recipe.shoppingList = recipe.shoppingList || [];

  // Ensure nutrition object exists with defaults
  recipe.nutrition = recipe.nutrition || {
    protein: "0g",
    carbs: "0g",
    fat: "0g",
    fiber: "0g",
  };

  // Ensure id field exists (backend uses generationId as MongoDB ObjectId)
  const backendRecipe = recipe as Recipe & BackendRecipeResponse;
  if (!recipe.id && backendRecipe.generationId) {
    recipe.id = backendRecipe.generationId;
  }

  // Parse dates
  recipe.createdAt = new Date(recipe.createdAt);
  if (recipe.updatedAt) {
    recipe.updatedAt = new Date(recipe.updatedAt);
  }

  return { recipe };
}

// ============================================================================
// Saved Recipes API
// ============================================================================

export interface SaveRecipeRequest {
  recipe: Recipe;
  notes?: string;
  rating?: number;
}

export interface SaveRecipeResponse {
  savedRecipe: SavedRecipe;
  message: string;
}

/**
 * Save a recipe to user's collection
 */
export async function saveRecipe(
  request: SaveRecipeRequest
): Promise<SaveRecipeResponse> {
  // Extract recipe ID and prepare payload for backend
  const backendRecipe = request.recipe as Recipe & BackendRecipeResponse;
  const recipeId =
    request.recipe.id || backendRecipe._id || backendRecipe.generationId;

  if (!recipeId) {
    throw new APIError("Recipe ID is missing. Cannot save recipe.", 400);
  }

  const payload = {
    recipeId,
    notes: request.notes,
    rating: request.rating,
  };

  // Validate payload
  const validatedPayload = saveRecipeSchema.parse(payload);

  const response = await apiRequest<{
    success?: boolean;
    data?: SavedRecipe;
    savedRecipe?: SavedRecipe;
    message?: string;
  }>("/api/users/me/saved", {
    method: "POST",
    body: JSON.stringify(validatedPayload),
  });

  // Handle backend response format
  const savedRecipe = response.data || response.savedRecipe;
  const message = response.message || "Recipe saved successfully";

  if (!savedRecipe) {
    throw new APIError("Invalid response format from server", 500);
  }

  // Parse dates
  savedRecipe.createdAt = new Date(savedRecipe.createdAt);
  savedRecipe.savedAt = new Date(savedRecipe.savedAt);
  if (savedRecipe.updatedAt) {
    savedRecipe.updatedAt = new Date(savedRecipe.updatedAt);
  }
  if (savedRecipe.lastCooked) {
    savedRecipe.lastCooked = new Date(savedRecipe.lastCooked);
  }

  return { savedRecipe, message };
}

/**
 * Get all saved recipes for current user
 */
export async function getSavedRecipes(): Promise<SavedRecipe[]> {
  const response = await apiRequest<{
    success?: boolean;
    data?: {
      recipes?: SavedRecipe[];
      userId?: string;
      totalCount?: number;
    };
    recipes?: SavedRecipe[];
  }>("/api/users/me/saved", {
    method: "GET",
  });

  // Handle backend response format - recipes are nested in data.recipes
  const recipesData = response.data?.recipes || response.recipes || [];

  // Parse dates
  const recipes = recipesData.map((recipe) => ({
    ...recipe,
    createdAt: new Date(recipe.createdAt),
    savedAt: new Date(recipe.savedAt),
    updatedAt: recipe.updatedAt ? new Date(recipe.updatedAt) : undefined,
    lastCooked: recipe.lastCooked ? new Date(recipe.lastCooked) : undefined,
  }));

  return recipes;
}

/**
 * Get a single saved recipe by ID
 */
export async function getSavedRecipeById(id: string): Promise<SavedRecipe> {
  const response = await apiRequest<{
    success?: boolean;
    data?: SavedRecipe;
    recipe?: SavedRecipe;
  }>(`/api/users/me/saved/${id}`, {
    method: "GET",
  });

  // Handle backend response format
  const recipeData = response.data || response.recipe;

  if (!recipeData) {
    throw new APIError("Invalid response format from server", 500);
  }

  // Parse dates
  const recipe = {
    ...recipeData,
    createdAt: new Date(recipeData.createdAt),
    savedAt: new Date(recipeData.savedAt),
    updatedAt: recipeData.updatedAt
      ? new Date(recipeData.updatedAt)
      : undefined,
    lastCooked: recipeData.lastCooked
      ? new Date(recipeData.lastCooked)
      : undefined,
  };

  return recipe;
}

export interface UpdateRecipeRequest {
  notes?: string;
  rating?: number;
  lastCooked?: string;
}

export interface UpdateRecipeResponse {
  recipe: SavedRecipe;
  message: string;
}

/**
 * Update a saved recipe
 */
export async function updateSavedRecipe(
  id: string,
  updates: UpdateRecipeRequest
): Promise<UpdateRecipeResponse> {
  // Validate updates
  const validatedUpdates = updateRecipeSchema.parse(updates);

  const response = await apiRequest<{
    success?: boolean;
    data?: SavedRecipe;
    recipe?: SavedRecipe;
    message?: string;
  }>(`/api/users/me/saved/${id}`, {
    method: "PUT",
    body: JSON.stringify(validatedUpdates),
  });

  // Handle backend response format
  const recipeData = response.data || response.recipe;
  const message = response.message || "Recipe updated successfully";

  if (!recipeData) {
    throw new APIError("Invalid response format from server", 500);
  }

  // Parse dates
  recipeData.createdAt = new Date(recipeData.createdAt);
  recipeData.savedAt = new Date(recipeData.savedAt);
  if (recipeData.updatedAt) {
    recipeData.updatedAt = new Date(recipeData.updatedAt);
  }
  if (recipeData.lastCooked) {
    recipeData.lastCooked = new Date(recipeData.lastCooked);
  }

  return { recipe: recipeData, message };
}

export interface DeleteRecipeResponse {
  message: string;
  deletedId: string;
}

/**
 * Delete a saved recipe
 */
export async function deleteSavedRecipe(
  id: string
): Promise<DeleteRecipeResponse> {
  const response = await apiRequest<DeleteRecipeResponse>(
    `/api/users/me/saved/${id}`,
    {
      method: "DELETE",
    }
  );

  return response;
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Check if error is authentication related
 */
export function isAuthError(error: unknown): boolean {
  return error instanceof APIError && error.statusCode === 401;
}

/**
 * Check if error is validation related
 */
export function isValidationError(error: unknown): boolean {
  return error instanceof APIError && error.statusCode === 400;
}

/**
 * Check if error is not found
 */
export function isNotFoundError(error: unknown): boolean {
  return error instanceof APIError && error.statusCode === 404;
}
