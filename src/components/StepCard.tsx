
import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StepCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  isActive?: boolean;
  isCompleted?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function StepCard({
  title,
  description,
  icon,
  isActive = false,
  isCompleted = false,
  onClick,
  className,
}: StepCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "glass-card p-6 cursor-pointer rtl",
        isActive && "ring-2 ring-primary shadow-lg",
        isCompleted && "bg-primary/10",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-4 mb-3">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center text-white",
          isActive ? "bg-primary" : "bg-muted",
          isCompleted && "bg-green-500"
        )}>
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
}
