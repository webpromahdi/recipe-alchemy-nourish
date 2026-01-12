import React from 'react';
import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div
      className={cn(
        'rounded-full border-primary/30 border-t-primary animate-spin',
        sizeClasses[size],
        className
      )}
    />
  );
};

export const FullPageLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <Loader size="lg" />
        <p className="text-muted-foreground animate-pulse-soft">Loading...</p>
      </div>
    </div>
  );
};

export const GeneratingLoader: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <div className="relative">
        <div className="h-20 w-20 rounded-full gradient-primary opacity-20 animate-ping" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader size="lg" />
        </div>
      </div>
      <div className="text-center">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2">
          Crafting Your Perfect Recipe
        </h3>
        <p className="text-muted-foreground">
          Our AI is creating a personalized recipe just for you...
        </p>
      </div>
    </div>
  );
};
