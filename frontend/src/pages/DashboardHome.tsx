import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChefHat, Heart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const DashboardHome: React.FC = () => {
  const { user } = useAuth();

  const quickStats = [
    {
      label: "Recipes Generated",
      value: "12",
      icon: ChefHat,
      color: "text-primary",
    },
    {
      label: "Saved Recipes",
      value: "8",
      icon: Heart,
      color: "text-destructive",
    },
    { label: "This Week", value: "+4", icon: TrendingUp, color: "text-accent" },
  ];

  const recentRecipes = [
    { name: "Mediterranean Quinoa Bowl", cuisine: "Greek", time: "40 min" },
    { name: "Thai Green Curry", cuisine: "Thai", time: "35 min" },
    { name: "Grilled Salmon Salad", cuisine: "American", time: "25 min" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-card border border-border/50">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Welcome back, {user?.name?.split(" ")[0] || "Chef"}! 👋
        </h1>
        <p className="text-muted-foreground mb-6">
          Ready to discover your next healthy meal? Let's create something
          delicious.
        </p>
        <Link to="/dashboard/generate">
          <Button variant="hero" size="lg">
            Generate New Recipe
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl p-5 shadow-soft border border-border/50"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Recipes */}
      <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Recent Recipes
          </h2>
          <Link
            to="/dashboard/saved"
            className="text-primary text-sm hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="space-y-4">
          {recentRecipes.map((recipe, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground">
                  🥗
                </div>
                <div>
                  <p className="font-medium text-foreground">{recipe.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {recipe.cuisine}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{recipe.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-secondary/50 rounded-2xl p-6 border border-border/50">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          💡 Quick Tip
        </h3>
        <p className="text-muted-foreground">
          For the best results, try to be specific about your dietary
          preferences and any nutritional goals you have. Our AI works best with
          detailed inputs!
        </p>
      </div>
    </div>
  );
};

export default DashboardHome;
