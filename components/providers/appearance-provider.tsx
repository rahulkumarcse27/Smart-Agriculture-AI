"use client";

import { createContext, useContext, useEffect, useState } from "react";

type AppearanceContextType = {
  accentColor: string;
  setAccentColor: (v: string) => void;

  fontSize: string;
  setFontSize: (v: string) => void;

  layout: string;
  setLayout: (v: string) => void;
};

const AppearanceContext = createContext<AppearanceContextType | null>(null);

export function AppearanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [accentColor, setAccentColor] = useState("Green");
  const [fontSize, setFontSize] = useState("Medium");
  const [layout, setLayout] = useState("Default");

  useEffect(() => {
    const saved = localStorage.getItem("appearance");

    if (saved) {
      const data = JSON.parse(saved);

      setAccentColor(data.accentColor || "Green");
      setFontSize(data.fontSize || "Medium");
      setLayout(data.layout || "Default");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "appearance",
      JSON.stringify({
        accentColor,
        fontSize,
        layout,
      }),
    );
  }, [accentColor, fontSize, layout]);
  useEffect(() => {
    const root = document.documentElement;

    // Accent Color
    switch (accentColor) {
      case "Blue":
        root.style.setProperty("--accent-color", "#2563eb");
        break;

      case "Purple":
        root.style.setProperty("--accent-color", "#9333ea");
        break;

      case "Orange":
        root.style.setProperty("--accent-color", "#ea580c");
        break;

      default:
        root.style.setProperty("--accent-color", "#22c55e");
    }

    // Font Size
    switch (fontSize) {
      case "Small":
        root.style.fontSize = "14px";
        break;

      case "Large":
        root.style.fontSize = "18px";
        break;

      default:
        root.style.fontSize = "16px";
    }

    // Layout
    switch (layout) {
      case "Compact":
        root.style.setProperty("--layout-space", "0.5rem");
        break;

      case "Comfortable":
        root.style.setProperty("--layout-space", "2rem");
        break;

      default:
        root.style.setProperty("--layout-space", "1rem");
    }
  }, [accentColor, fontSize, layout]);

  return (
    <AppearanceContext.Provider
      value={{
        accentColor,
        setAccentColor,
        fontSize,
        setFontSize,
        layout,
        setLayout,
      }}
    >
      {children}
    </AppearanceContext.Provider>
  );
}

export const useAppearance = () => {
  const context = useContext(AppearanceContext);

  if (!context) {
    throw new Error("useAppearance must be used inside AppearanceProvider");
  }

  return context;
};
