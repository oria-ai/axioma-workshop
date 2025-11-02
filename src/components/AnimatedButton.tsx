
import { ButtonHTMLAttributes, ReactNode, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  className,
  ...props
}, ref) => {
  const baseClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
  }[variant];

  const sizeClass = {
    sm: "text-sm px-4 py-2",
    md: "px-6 py-3",
    lg: "text-lg px-8 py-4",
  }[size];

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseClass, sizeClass, "rtl flex items-center justify-center gap-2", className)}
      // Remove any incompatible props from ButtonHTMLAttributes
      {...(props as any)}
    >
      {icon && iconPosition === "right" && (
        <span className={cn(iconPosition === "right" && "order-last")}>{icon}</span>
      )}
      {children}
      {icon && iconPosition === "left" && (
        <span className={cn(iconPosition === "left" && "order-first")}>{icon}</span>
      )}
    </motion.button>
  );
});

AnimatedButton.displayName = "AnimatedButton";

export default AnimatedButton;
