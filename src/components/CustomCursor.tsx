import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";

interface CursorProps {
  disabled?: boolean;
}

export function CustomCursor({ disabled = false }: CursorProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const scale = useTransform(cursorX, () => (isHovering ? 1.5 : 1));
  const opacity = useTransform(cursorX, () => (isVisible ? 1 : 0));

  // Trail dots
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    if (disabled) return;

    const moveCursor = (e: MouseEvent) => {
      const posX = e.clientX;
      const posY = e.clientY;

      cursorX.set(posX - 10);
      cursorY.set(posY - 10);

      // Add trail dot
      setTrail((prev) => {
        const newTrail = [...prev, { x: posX, y: posY, id: Date.now() }];
        return newTrail.slice(-8); // Keep last 8 dots
      });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    // Hide cursor when scrolling
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      setIsVisible(false);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsVisible(true), 150);
    };

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [disabled]);

  // Remove trail dots after delay
  useEffect(() => {
    if (trail.length > 0) {
      const timer = setTimeout(() => {
        setTrail((prev) => prev.slice(1));
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [trail]);

  if (disabled) return null;

  return (
    <>
      {/* Trail dots */}
      {trail.map((dot, index) => (
        <motion.div
          key={dot.id}
          initial={{ opacity: 0.6, scale: 1 - index * 0.1 }}
          animate={{ opacity: 0, scale: 0.5 - index * 0.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed pointer-events-none z-[9999] w-3 h-3 rounded-full"
          style={{
            left: dot.x,
            top: dot.y,
            background: `linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)`,
            filter: "blur(2px)",
          }}
        />
      ))}

      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-[10000] mix-blend-difference"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          scale,
          opacity,
        }}
      >
        {/* Outer ring */}
        <motion.div
          className="w-5 h-5 rounded-full border-2 border-white"
          animate={{
            scale: isClicking ? 0.8 : 1,
            rotate: isHovering ? 180 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
        {/* Inner dot */}
        <motion.div
          className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white"
          animate={{
            scale: isClicking ? 1.5 : 1,
          }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>

      {/* Gradient glow effect */}
      <motion.div
        className="fixed pointer-events-none z-[9998] rounded-full blur-xl"
        animate={{
          scale: isHovering ? 2 : 1,
        }}
        transition={{ duration: 0.3 }}
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          opacity,
          x: 5,
          y: 5,
          width: 40,
          height: 40,
          background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(139,92,246,0.2) 50%, rgba(236,72,153,0.1) 100%)",
        }}
      />
    </>
  );
}
