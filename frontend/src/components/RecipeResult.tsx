import React, { useState } from "react";
import {
  Clock,
  Users,
  Flame,
  ChefHat,
  ShoppingCart,
  Play,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/Badge";
import { cn } from "@/lib/utils";
import { Recipe } from "@/lib/api";
import recipeBowl from "@/assets/recipe-bowl.jpg";

interface RecipeResultProps {
  recipe: Recipe;
  onBack: () => void;
  onSave?: (recipe: Recipe) => void;
  isSaving?: boolean;
}

export const RecipeResult: React.FC<RecipeResultProps> = ({
  recipe,
  onBack,
  onSave,
  isSaving,
}) => {
  const [activeTab, setActiveTab] = useState<
    "ingredients" | "steps" | "shopping"
  >("ingredients");
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [copiedList, setCopiedList] = useState(false);

  const copyShoppingList = () => {
    if (!recipe.shoppingList || recipe.shoppingList.length === 0) return;
    const list = recipe.shoppingList
      .map(
        (cat) =>
          `${cat.category}:\n${cat.items.map((i) => `  - ${i}`).join("\n")}`
      )
      .join("\n\n");
    navigator.clipboard.writeText(list);
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2000);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <img
          src={recipeBowl}
          alt={recipe.title}
          className="w-full h-64 sm:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {recipe.tags &&
              recipe.tags.length > 0 &&
              recipe.tags.map((tag) => (
                <Badge key={tag} variant="primary" size="sm">
                  {tag}
                </Badge>
              ))}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-1">
            {recipe.title}
          </h1>
          <p className="text-primary-foreground/80 text-sm sm:text-base">
            {recipe.subtitle}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-card rounded-xl p-4 text-center shadow-soft border border-border/50">
          <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground">Prep Time</p>
          <p className="font-semibold text-foreground">{recipe.prepTime}</p>
        </div>
        <div className="bg-card rounded-xl p-4 text-center shadow-soft border border-border/50">
          <ChefHat className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground">Cook Time</p>
          <p className="font-semibold text-foreground">{recipe.cookTime}</p>
        </div>
        <div className="bg-card rounded-xl p-4 text-center shadow-soft border border-border/50">
          <Users className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground">Servings</p>
          <p className="font-semibold text-foreground">{recipe.servings}</p>
        </div>
        <div className="bg-card rounded-xl p-4 text-center shadow-soft border border-border/50">
          <Flame className="h-5 w-5 mx-auto mb-2 text-accent" />
          <p className="text-sm text-muted-foreground">Calories</p>
          <p className="font-semibold text-foreground">{recipe.calories}</p>
        </div>
      </div>

      {/* Nutrition */}
      <div className="bg-card rounded-xl p-4 mb-8 shadow-soft border border-border/50">
        <h3 className="font-semibold text-foreground mb-3">
          Nutrition per serving
        </h3>
        <div className="flex justify-between">
          <div className="text-center">
            <p className="font-bold text-primary">{recipe.nutrition.protein}</p>
            <p className="text-xs text-muted-foreground">Protein</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">
              {recipe.nutrition.carbs}
            </p>
            <p className="text-xs text-muted-foreground">Carbs</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">{recipe.nutrition.fat}</p>
            <p className="text-xs text-muted-foreground">Fat</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">
              {recipe.nutrition.fiber}
            </p>
            <p className="text-xs text-muted-foreground">Fiber</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <Button
          variant={activeTab === "ingredients" ? "default" : "outline"}
          onClick={() => setActiveTab("ingredients")}
          className="flex-shrink-0"
        >
          Ingredients
        </Button>
        <Button
          variant={activeTab === "steps" ? "default" : "outline"}
          onClick={() => setActiveTab("steps")}
          className="flex-shrink-0"
        >
          Instructions
        </Button>
        <Button
          variant={activeTab === "shopping" ? "default" : "outline"}
          onClick={() => setActiveTab("shopping")}
          className="flex-shrink-0"
        >
          <ShoppingCart className="h-4 w-4 mr-1" />
          Shopping List
        </Button>
      </div>

      {/* Tab Content */}
      {activeTab === "ingredients" && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-card rounded-xl p-6 shadow-soft border border-border/50">
            <h3 className="font-display text-lg font-semibold mb-4">
              Main Ingredients
            </h3>
            <ul className="space-y-3">
              {recipe.ingredients &&
                recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="h-5 w-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      <strong className="text-primary">{ing.amount}</strong>{" "}
                      {ing.item}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
          {recipe.dressingIngredients &&
            recipe.dressingIngredients.length > 0 && (
              <div className="bg-card rounded-xl p-6 shadow-soft border border-border/50">
                <h3 className="font-display text-lg font-semibold mb-4">
                  Dressing/Sauce
                </h3>
                <ul className="space-y-3">
                  {recipe.dressingIngredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="h-5 w-5 rounded-full border-2 border-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">
                        <strong className="text-accent">{ing.amount}</strong>{" "}
                        {ing.item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      )}

      {activeTab === "steps" && (
        <div className="space-y-4 animate-fade-in">
          {recipe.steps &&
            recipe.steps.map((step) => (
              <div
                key={step.number}
                className={cn(
                  "bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden transition-all duration-300",
                  expandedStep === step.number && "ring-2 ring-primary/20"
                )}
              >
                <button
                  onClick={() =>
                    setExpandedStep(
                      expandedStep === step.number ? null : step.number
                    )
                  }
                  className="w-full p-4 flex items-center gap-4 text-left"
                >
                  <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      {step.title}
                    </h4>
                  </div>
                  {expandedStep === step.number ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
                {expandedStep === step.number && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <p className="text-muted-foreground mb-3 ml-14">
                      {step.description}
                    </p>
                    {step.tip && (
                      <div className="ml-14 bg-accent/10 text-accent rounded-lg p-3 text-sm">
                        <strong>💡 Tip:</strong> {step.tip}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      {activeTab === "shopping" && (
        <div className="animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display text-lg font-semibold">
              Shopping List
            </h3>
            <Button variant="outline" size="sm" onClick={copyShoppingList}>
              {copiedList ? (
                <>
                  <Check className="h-4 w-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1" />
                  Copy List
                </>
              )}
            </Button>
          </div>
          <div className="space-y-4">
            {recipe.shoppingList &&
              recipe.shoppingList.map((category) => (
                <div
                  key={category.category}
                  className="bg-card rounded-xl p-4 shadow-soft border border-border/50"
                >
                  <h4 className="font-semibold text-primary mb-3">
                    {category.category}
                  </h4>
                  <ul className="space-y-2">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          className="rounded border-input"
                        />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* YouTube Preview */}
      <div className="mt-8">
        <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
          <Play className="h-5 w-5 text-destructive" />
          Video Tutorial
        </h3>
        <div className="relative rounded-xl overflow-hidden bg-muted aspect-video">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-destructive flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-destructive-foreground ml-1" />
              </div>
              <p className="text-muted-foreground">Click to play tutorial</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Generate Another Recipe
        </Button>
        {onSave && (
          <Button
            variant="hero"
            className="flex-1"
            onClick={() => onSave(recipe)}
            disabled={isSaving || recipe.isSaved}
          >
            <Heart
              className={cn("h-4 w-4 mr-2", recipe.isSaved && "fill-current")}
            />
            {recipe.isSaved ? "Saved" : isSaving ? "Saving..." : "Save Recipe"}
          </Button>
        )}
      </div>
    </div>
  );
};
