
import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TransitionContainerProps {
  children: ReactNode;
  isVisible: boolean;
  direction?: "left" | "right" | "up" | "down";
  duration?: number;
  className?: string;
}

export default function TransitionContainer({
  children,
  isVisible,
  direction = "right",
  duration = 0.5,
  className,
}: TransitionContainerProps) {
  const variants = {
    initial: {
      opacity: 0,
      x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
      y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      x: direction === "left" ? -100 : direction === "right" ? 100 : 0,
      y: direction === "up" ? -100 : direction === "down" ? 100 : 0,
      transition: {
        duration,
        ease: "easeInOut",
      },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key={direction}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          className={cn("w-full", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
