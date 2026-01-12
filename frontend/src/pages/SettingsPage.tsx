import React from "react";
import { User, Bell, Shield, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/Input";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";

const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const settingsSections = [
    {
      icon: User,
      title: "Profile",
      description: "Manage your personal information",
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Configure notification preferences",
    },
    {
      icon: Shield,
      title: "Privacy",
      description: "Control your privacy settings",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto pb-20 lg:pb-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Settings
        </h1>
        <p className="text-muted-foreground">Manage your account preferences</p>
      </div>

      {/* Profile Section */}
      <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 mb-6">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          Profile Information
        </h2>
        <div className="space-y-4">
          <Input
            label="Full Name"
            defaultValue={user?.name || ""}
            placeholder="Your name"
          />
          <Input
            label="Email"
            type="email"
            defaultValue={user?.email || ""}
            placeholder="your@email.com"
          />
          <Button variant="default">Save Changes</Button>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 mb-6">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          Appearance
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">Dark Mode</p>
            <p className="text-sm text-muted-foreground">
              Toggle dark mode on or off
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-8 rounded-full transition-colors duration-200 ${
              theme === "dark" ? "bg-primary" : "bg-muted"
            }`}
          >
            <div
              className={`absolute top-1 w-6 h-6 rounded-full bg-card shadow-sm transition-transform duration-200 ${
                theme === "dark" ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Other Settings */}
      <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50">
        <h2 className="font-display text-lg font-semibold text-foreground mb-6">
          Other Settings
        </h2>
        <div className="space-y-4">
          {settingsSections.slice(1).map((section) => (
            <div
              key={section.title}
              className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{section.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
