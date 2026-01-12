import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Sparkles,
  ShoppingCart,
  Play,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { features } from "@/data/mockData";
import heroFood from "@/assets/hero-food.jpg";

const LandingPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-5">
            <Link to={user ? "/dashboard" : "/signup"} className="hidden sm:block">
              <Button variant="hero" size="sm">
                {user ? "Dashboard" : "Get Started"}
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in max-sm:flex max-sm:flex-col max-sm:items-center max-sm:text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-6 max-sm:mx-auto">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">AI-Powered Recipes</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
                Discover Healthy Recipes{" "}
                <span className="text-primary">Tailored to You</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Enter your preferences, allergies, and nutritional needs. Our AI
                creates personalized, delicious recipes with shopping lists and
                video tutorials.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-sm:w-full">
                <Link to={user ? "/dashboard" : "/signup"}>
                  <Button
                    variant="hero"
                    size="xl"
                    className="w-full sm:w-auto "
                  >
                    {user ? "Go to Dashboard" : "Generate Recipes"}
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                {!user && (
                  <Link to="/login">
                    <Button
                      variant="glass"
                      size="xl"
                      className="w-full sm:w-auto"
                    >
                      <Play className="h-5 w-5" />
                      Watch Demo
                    </Button>
                  </Link>
                )}
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Free to start</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>No credit card</span>
                </div>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={heroFood}
                  alt="Delicious healthy Mediterranean bowl"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-card animate-fade-in hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">420 cal</p>
                    <p className="text-sm text-muted-foreground">per serving</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-card animate-fade-in hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl gradient-warm flex items-center justify-center">
                    <ShoppingCart className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Smart List</p>
                    <p className="text-sm text-muted-foreground">
                      Auto-generated
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Healthy Eating
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From personalized recipes to organized shopping lists, we make
              healthy cooking effortless.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-2xl shadow-card border border-border/50 card-hover animate-slide-up max-sm:text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-3xl p-8 sm:p-12 shadow-elevated border border-border/50 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Eat Healthier?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of health-conscious foodies creating personalized
              recipes every day.
            </p>
            <Link to="/signup">
              <Button variant="hero" size="xl">
                Start Cooking Today
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Logo size="sm" />
            <p className="text-sm text-muted-foreground">
              © 2026 NourishAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
