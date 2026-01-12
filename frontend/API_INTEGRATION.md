# Backend API Integration

This document describes the backend API integration for the Recipe Alchemy Nourish application.

## Overview

The frontend is integrated with a backend API that handles:

- Recipe generation using AI
- Saving recipes to MongoDB
- Fetching, updating, and deleting saved recipes
- Firebase Authentication for protected endpoints

## Configuration

### Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Backend API Configuration
VITE_API_BASE_URL=http://localhost:3000
```

**Important**: Update `VITE_API_BASE_URL` to match your backend server URL.

## API Integration Architecture

### Core Files

1. **`src/lib/api.ts`** - Centralized API service layer

   - Handles all HTTP requests
   - Automatic Firebase token attachment
   - Error handling and validation
   - Type-safe request/response interfaces

2. **`src/lib/queryClient.ts`** - React Query configuration

   - Query client setup
   - Global query/mutation defaults
   - Cache management
   - Query key definitions

3. **`src/lib/firebase.ts`** - Firebase initialization
   - Firebase app configuration
   - Auth instance export
   - Environment variable validation

## Authentication Flow

### How It Works

1. User logs in via Firebase Authentication
2. Firebase provides an ID token
3. For each API request:
   - Token is retrieved using `auth.currentUser.getIdToken()`
   - Token is sent in `Authorization: Bearer <token>` header
4. Backend validates the token
5. Backend extracts `userId` from the token
6. Backend performs the requested operation

### Important Notes

- **DO NOT** send `userId` manually in request bodies
- The backend extracts it from the Firebase token
- All API requests automatically include the token
- 401 errors trigger automatic redirect to login

## API Endpoints

### 1. Generate Recipe

**Endpoint**: `POST /api/recipes/generate`

**Request Body**:

```typescript
{
  dietaryPreferences: string[];      // e.g., ["vegetarian", "vegan"]
  allergies: string[];               // e.g., ["nuts", "dairy"]
  nutritionalFocus?: string;         // e.g., "iron", "high-protein"
  cuisineType?: string;              // e.g., "italian", "mexican"
  maxPrepTime?: number;
  maxCookTime?: number;
  maxCalories?: number;
  servings?: number;
  difficulty?: "Easy" | "Medium" | "Hard";
}
```

**Response**:

```typescript
{
  recipe: Recipe;
  generationId?: string;
}
```

**Frontend Usage**:

```typescript
import { generateRecipe } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";

const mutation = useMutation({
  mutationFn: generateRecipe,
  onSuccess: (data) => {
    console.log("Generated recipe:", data.recipe);
  },
});

mutation.mutate({
  dietaryPreferences: ["vegetarian"],
  allergies: ["nuts"],
  cuisineType: "italian",
});
```

### 2. Save Recipe

**Endpoint**: `POST /api/saved-recipes`

**Request Body**:

```typescript
{
  recipe: Recipe;
  notes?: string;
  rating?: number;      // 1-5
}
```

**Response**:

```typescript
{
  savedRecipe: SavedRecipe;
  message: string;
}
```

**Frontend Usage**:

```typescript
import { saveRecipe } from "@/lib/api";

const mutation = useMutation({
  mutationFn: saveRecipe,
  onSuccess: () => {
    toast.success("Recipe saved!");
  },
});

mutation.mutate({ recipe: myRecipe });
```

### 3. Get Saved Recipes

**Endpoint**: `GET /api/saved-recipes`

**Response**:

```typescript
{
  recipes: SavedRecipe[];
}
```

**Frontend Usage**:

```typescript
import { getSavedRecipes } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryClient";

const { data: recipes, isLoading } = useQuery({
  queryKey: queryKeys.savedRecipes,
  queryFn: getSavedRecipes,
});
```

### 4. Get Single Saved Recipe

**Endpoint**: `GET /api/saved-recipes/:id`

**Response**:

```typescript
{
  recipe: SavedRecipe;
}
```

### 5. Update Saved Recipe

**Endpoint**: `PATCH /api/saved-recipes/:id`

**Request Body**:

```typescript
{
  notes?: string;
  rating?: number;      // 1-5
  lastCooked?: string;  // ISO date string
}
```

**Response**:

```typescript
{
  recipe: SavedRecipe;
  message: string;
}
```

### 6. Delete Saved Recipe

**Endpoint**: `DELETE /api/saved-recipes/:id`

**Response**:

```typescript
{
  message: string;
  deletedId: string;
}
```

## Error Handling

### Error Types

All API functions throw `APIError` instances:

```typescript
class APIError extends Error {
  statusCode: number;
  details?: any;
}
```

### Error Helper Functions

```typescript
import { isAuthError, isValidationError, isNotFoundError } from "@/lib/api";

try {
  await generateRecipe(params);
} catch (error) {
  if (isAuthError(error)) {
    // Redirect to login
    navigate("/login");
  } else if (isValidationError(error)) {
    // Show validation errors
    toast.error(error.message);
  }
}
```

### Automatic Error Handling

- **401 Unauthorized**: User is redirected to login page
- **Network errors**: User-friendly error message displayed
- **Validation errors**: Backend error messages shown in toast notifications

## State Management with React Query

### Query Keys

Centralized query keys for cache management:

```typescript
import { queryKeys } from "@/lib/queryClient";

// All saved recipes
queryKeys.savedRecipes;

// Single saved recipe
queryKeys.savedRecipe(id);
```

### Cache Invalidation

```typescript
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryClient";

const queryClient = useQueryClient();

// Invalidate saved recipes after save/update/delete
queryClient.invalidateQueries({
  queryKey: queryKeys.savedRecipes,
});
```

### Optimistic Updates

The app uses optimistic updates for better UX:

```typescript
// Delete mutation with optimistic update
const deleteMutation = useMutation({
  mutationFn: deleteSavedRecipe,
  onSuccess: (_, deletedId) => {
    // Remove from cache immediately
    queryClient.setQueryData(
      queryKeys.savedRecipes,
      (old) => old?.filter((recipe) => recipe.id !== deletedId) ?? []
    );
  },
});
```

## Component Integration Examples

### Recipe Generation Page

See: `src/pages/GenerateRecipe.tsx`

Features:

- Form for collecting user preferences
- Loading state during generation
- Error handling with toast notifications
- Save functionality for generated recipes

### Saved Recipes Page

See: `src/pages/SavedRecipes.tsx`

Features:

- Fetches all saved recipes on load
- Loading skeletons
- Empty state
- Delete confirmation dialog
- Optimistic UI updates

### Recipe Detail Page

See: `src/pages/SavedRecipeDetail.tsx`

Features:

- View saved recipe details
- Edit notes
- Update rating
- Delete recipe
- Navigation back to saved recipes

## TypeScript Types

All types are exported from `src/lib/api.ts`:

```typescript
import type {
  Recipe,
  SavedRecipe,
  RecipeGenerationParams,
  SaveRecipeRequest,
  UpdateRecipeRequest,
  APIError,
} from "@/lib/api";
```

## Testing the Integration

### 1. Start the Backend

Ensure your backend server is running and accessible at the URL specified in `VITE_API_BASE_URL`.

### 2. Start the Frontend

```bash
npm run dev
```

### 3. Test Flow

1. **Sign up/Login** - Firebase authentication should work
2. **Generate Recipe** - Navigate to Generate Recipe page
   - Fill in preferences
   - Click "Generate Recipe"
   - Should see loading state
   - Should display generated recipe
3. **Save Recipe** - Click "Save Recipe" button
   - Should see success toast
   - Button should change to "Saved"
4. **View Saved Recipes** - Navigate to Saved Recipes
   - Should see list of saved recipes
   - Should be able to click "View Recipe"
5. **Update Recipe** - On recipe detail page
   - Rate the recipe
   - Add notes
   - Should see success toast
6. **Delete Recipe** - Click delete button
   - Confirm deletion
   - Should redirect to saved recipes list

## Troubleshooting

### "Not authenticated" errors

- Check that Firebase configuration is correct in `.env.local`
- Verify user is logged in
- Check browser console for Firebase errors
- Ensure backend is validating Firebase tokens correctly

### Network errors

- Verify `VITE_API_BASE_URL` is correct
- Check that backend server is running
- Check browser network tab for CORS issues
- Verify backend is accessible from frontend

### Token expired errors

- Firebase tokens expire after 1 hour
- Frontend automatically refreshes tokens
- If issue persists, log out and log back in

### Backend not receiving userId

- Backend should extract userId from Firebase token
- DO NOT send userId manually in request body
- Check backend token validation logic

## Security Considerations

1. **Never expose Firebase config** - These are public but rate-limited
2. **Token in headers only** - Never pass tokens in URL or body
3. **HTTPS in production** - Always use HTTPS for API calls
4. **CORS configuration** - Backend should have proper CORS setup
5. **Token validation** - Backend must validate every token

## Future Enhancements

Potential improvements:

1. **Request cancellation** - Cancel pending requests on navigation
2. **Retry logic** - Configurable retry for failed requests
3. **Offline support** - Cache recipes for offline viewing
4. **Image upload** - Add recipe image upload functionality
5. **Batch operations** - Delete multiple recipes at once
6. **Export recipes** - Export to PDF or other formats

## Support

For issues or questions:

1. Check browser console for errors
2. Check network tab for API request/response details
3. Verify environment variables are set correctly
4. Ensure backend is running and accessible
