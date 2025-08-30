
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  steps: number;
  currentStep: number;
  className?: string;
}

export default function ProgressIndicator({
  steps,
  currentStep,
  className,
}: ProgressIndicatorProps) {
  return (
    <div className={cn("flex justify-center items-center gap-3", className)}>
      {Array.from({ length: steps }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{
            scale: i === currentStep ? 1.2 : 0.8,
            opacity: i <= currentStep ? 1 : 0.5,
            backgroundColor: i <= currentStep ? "var(--primary)" : "var(--muted)",
          }}
          transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
          className={cn(
            "step-dot w-3 h-3 rounded-full",
            i === currentStep && "active",
            i < currentStep && "bg-primary/80"
          )}
        />
      ))}
    </div>
  );
}
