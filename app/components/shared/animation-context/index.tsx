"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AnimationContextType {
  isPageLoaded: boolean;
  setIsPageLoaded: (loaded: boolean) => void;
  animationDelay: number;
}

const AnimationContext = createContext<AnimationContextType | undefined>(
  undefined
);

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error("useAnimation must be used within an AnimationProvider");
  }
  return context;
};

interface AnimationProviderProps {
  children: React.ReactNode;
}

export const AnimationProvider: React.FC<AnimationProviderProps> = ({
  children,
}) => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [animationDelay, setAnimationDelay] = useState(0);

  useEffect(() => {
    // Simulate page load with a slight delay for smooth animation
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
      setAnimationDelay(50);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimationContext.Provider
      value={{ isPageLoaded, setIsPageLoaded, animationDelay }}
    >
      {children}
    </AnimationContext.Provider>
  );
};
