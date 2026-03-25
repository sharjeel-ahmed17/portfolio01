import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ThemeColorType = "blue" | "purple" | "green" | "orange" | "pink" | "cyan" | "red" | "violet";

export interface ThemeColorConfig {
  name: string;
  primary: string;
  primaryForeground: string;
  ring: string;
  gradient: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  icon: string;
}

export const themeColors: Record<ThemeColorType, ThemeColorConfig> = {
  blue: {
    name: "Blue",
    primary: "221.2 83.2% 53.3%",
    primaryForeground: "210 40% 98%",
    ring: "221.2 83.2% 53.3%",
    gradient: "from-blue-500 via-blue-600 to-blue-700",
    gradientFrom: "#3b82f6",
    gradientVia: "#2563eb",
    gradientTo: "#1d4ed8",
    icon: "🔵",
  },
  purple: {
    name: "Purple",
    primary: "271 76% 53%",
    primaryForeground: "210 40% 98%",
    ring: "271 76% 53%",
    gradient: "from-purple-500 via-purple-600 to-purple-700",
    gradientFrom: "#a855f7",
    gradientVia: "#9333ea",
    gradientTo: "#7e22ce",
    icon: "🟣",
  },
  green: {
    name: "Green",
    primary: "142 76% 36%",
    primaryForeground: "210 40% 98%",
    ring: "142 76% 36%",
    gradient: "from-green-500 via-green-600 to-green-700",
    gradientFrom: "#22c55e",
    gradientVia: "#16a34a",
    gradientTo: "#15803d",
    icon: "🟢",
  },
  orange: {
    name: "Orange",
    primary: "24 94% 50%",
    primaryForeground: "210 40% 98%",
    ring: "24 94% 50%",
    gradient: "from-orange-500 via-orange-600 to-orange-700",
    gradientFrom: "#f97316",
    gradientVia: "#ea580c",
    gradientTo: "#c2410c",
    icon: "🟠",
  },
  pink: {
    name: "Pink",
    primary: "330 81% 60%",
    primaryForeground: "210 40% 98%",
    ring: "330 81% 60%",
    gradient: "from-pink-500 via-pink-600 to-pink-700",
    gradientFrom: "#ec4899",
    gradientVia: "#db2777",
    gradientTo: "#be185d",
    icon: "🩷",
  },
  cyan: {
    name: "Cyan",
    primary: "187 92% 44%",
    primaryForeground: "210 40% 98%",
    ring: "187 92% 44%",
    gradient: "from-cyan-500 via-cyan-600 to-cyan-700",
    gradientFrom: "#06b6d4",
    gradientVia: "#0891b2",
    gradientTo: "#0e7490",
    icon: "💙",
  },
  red: {
    name: "Red",
    primary: "0 84% 60%",
    primaryForeground: "210 40% 98%",
    ring: "0 84% 60%",
    gradient: "from-red-500 via-red-600 to-red-700",
    gradientFrom: "#ef4444",
    gradientVia: "#dc2626",
    gradientTo: "#b91c1c",
    icon: "🔴",
  },
  violet: {
    name: "Violet",
    primary: "262 83% 58%",
    primaryForeground: "210 40% 98%",
    ring: "262 83% 58%",
    gradient: "from-violet-500 via-violet-600 to-violet-700",
    gradientFrom: "#8b5cf6",
    gradientVia: "#7c3aed",
    gradientTo: "#6d28d9",
    icon: "💜",
  },
};

interface ThemeContextType {
  currentTheme: ThemeColorType;
  setTheme: (theme: ThemeColorType) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Color theme state
  const [currentTheme, setCurrentTheme] = useState<ThemeColorType>(() => {
    const saved = localStorage.getItem("portfolio-theme-color");
    if (saved && Object.keys(themeColors).includes(saved)) {
      return saved as ThemeColorType;
    }
    return "blue";
  });

  // Dark/Light mode state - default to dark
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme-mode");
    if (saved !== null) {
      return saved === "dark";
    }
    return true; // Default to dark mode
  });

  // Apply dark/light mode class
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("portfolio-theme-mode", isDark ? "dark" : "light");
  }, [isDark]);

  // Apply color theme variables
  useEffect(() => {
    const colors = themeColors[currentTheme];
    const root = document.documentElement;
    
    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--primary-foreground", colors.primaryForeground);
    root.style.setProperty("--ring", colors.ring);
    
    localStorage.setItem("portfolio-theme-color", currentTheme);
  }, [currentTheme]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: setCurrentTheme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
