import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTheme, themeColors, ThemeColorType } from "@/context/ThemeContext";
import { Palette, Check } from "lucide-react";

export function ThemeSwitcher() {
  const { currentTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes = Object.keys(themeColors) as ThemeColorType[];

  return (
    <div className="relative">
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-accent transition-colors relative"
      >
        <Palette className="w-5 h-5" />
        {/* Current theme indicator */}
        <div
          className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background"
          style={{
            background: themeColors[currentTheme].gradientFrom,
          }}
        />
      </motion.button>

      {/* Theme Picker Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 top-12 z-50 glass rounded-2xl p-4 shadow-xl border border-border min-w-[280px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b">
                <h3 className="font-semibold text-sm">Theme Color</h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Close
                </motion.button>
              </div>

              {/* Theme Grid */}
              <div className="grid grid-cols-4 gap-3">
                {themes.map((theme) => (
                  <motion.button
                    key={theme}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setTheme(theme);
                      setIsOpen(false);
                    }}
                    className={`relative flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${
                      currentTheme === theme
                        ? "bg-accent ring-2 ring-primary"
                        : "hover:bg-accent/50"
                    }`}
                  >
                    {/* Color Preview Circle */}
                    <div
                      className="w-10 h-10 rounded-full shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${themeColors[theme].gradientFrom}, ${themeColors[theme].gradientTo})`,
                      }}
                    >
                      {currentTheme === theme && (
                        <div className="w-full h-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-white drop-shadow-lg" />
                        </div>
                      )}
                    </div>

                    {/* Theme Name */}
                    <span className="text-xs font-medium">{themeColors[theme].name}</span>

                    {/* Theme Emoji */}
                    <span className="text-sm">{themeColors[theme].icon}</span>
                  </motion.button>
                ))}
              </div>

              {/* Preview Bar */}
              <div className="mt-4 pt-3 border-t">
                <p className="text-xs text-muted-foreground mb-2">Preview</p>
                <div
                  className="h-8 rounded-lg w-full"
                  style={{
                    background: `linear-gradient(90deg, ${themeColors[currentTheme].gradientFrom}, ${themeColors[currentTheme].gradientVia}, ${themeColors[currentTheme].gradientTo})`,
                  }}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
