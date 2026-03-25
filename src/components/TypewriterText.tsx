import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TypewriterTextProps {
  sentences: string[];
  className?: string;
}

export function TypewriterText({ sentences, className }: TypewriterTextProps) {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    const currentSentence = sentences[currentSentenceIndex];
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 1500;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (currentCharIndex < currentSentence.length) {
          setDisplayedText(currentSentence.substring(0, currentCharIndex + 1));
          setCurrentCharIndex(currentCharIndex + 1);
        } else {
          // Finished typing, pause then start deleting
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Deleting
        if (currentCharIndex > 0) {
          setDisplayedText(currentSentence.substring(0, currentCharIndex - 1));
          setCurrentCharIndex(currentCharIndex - 1);
        } else {
          // Finished deleting, move to next sentence
          setIsDeleting(false);
          setCurrentSentenceIndex(
            (prev) => (prev + 1) % sentences.length
          );
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentCharIndex, isDeleting, currentSentenceIndex, sentences]);

  return (
    <div className={className}>
      <span className="text-gradient">
        {displayedText}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "steps(1)" }}
          className="inline-block w-0.5 h-8 ml-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        />
      </span>
    </div>
  );
}
