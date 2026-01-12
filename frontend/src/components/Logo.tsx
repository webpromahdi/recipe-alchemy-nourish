import React from "react";
import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = "md", showText = true }) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="gradient-primary rounded-xl p-2 transition-transform duration-300 group-hover:scale-105">
        <Leaf className={`${sizeClasses[size]} text-primary-foreground`} />
      </div>
      {showText && (
        <span
          className={`font-display font-semibold ${textClasses[size]} text-foreground`}
        >
          NourishAI
        </span>
      )}
    </Link>
  );
};
