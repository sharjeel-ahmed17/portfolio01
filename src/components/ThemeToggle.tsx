import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-accent transition-colors relative overflow-hidden"
      aria-label="Toggle theme"
    >
      {/* Animated icon container */}
      <div className="relative w-5 h-5">
        {/* Sun icon - shown in dark mode */}
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 0 : 90,
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Sun className="w-5 h-5 text-yellow-500" />
        </motion.div>

        {/* Moon icon - shown in light mode */}
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? -90 : 0,
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Moon className="w-5 h-5 text-slate-700" />
        </motion.div>
      </div>

      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          opacity: isDark ? 0.3 : 0.1,
        }}
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(234,179,8,0.3) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(148,163,184,0.3) 0%, transparent 70%)",
        }}
      />
    </motion.button>
  );
}
