import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  isLoading: boolean;
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* Animated rings */}
            <div className="relative w-32 h-32">
              <motion.div
                initial={{ rotate: 0, scale: 1 }}
                animate={{ rotate: 360, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-secondary border-l-transparent"
              />
              <motion.div
                initial={{ rotate: 0, scale: 0.8 }}
                animate={{ rotate: -360, scale: 0.8 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border-4 border-t-purple-500 border-r-transparent border-b-pink-500 border-l-transparent"
              />
              <motion.div
                initial={{ rotate: 0, scale: 0.6 }}
                animate={{ rotate: 360, scale: 0.6 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border-4 border-t-blue-500 border-r-transparent border-b-purple-500 border-l-transparent"
              />
            </div>

            {/* Loading text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 text-center"
            >
              <motion.h1
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent bg-[length:200%_200%]"
              >
                Loading
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1 mt-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
              />
            </motion.div>

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.cos((i * Math.PI) / 3) * 150,
                  y: Math.sin((i * Math.PI) / 3) * 150,
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
                className="absolute w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
