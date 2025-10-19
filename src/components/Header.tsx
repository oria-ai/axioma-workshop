import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  subtitle?: string | string[];
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
}

export default function Header({ title, subtitle, className, size = 'lg' }: HeaderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const getTextSize = () => {
    if (typeof size === 'number') {
      return `text-[${size}px]`;
    }
    
    switch (size) {
      case 'sm':
        return 'text-2xl md:text-3xl';
      case 'md':
        return 'text-3xl md:text-4xl';
      case 'lg':
        return 'text-4xl md:text-5xl';
      case 'xl':
        return 'text-5xl md:text-6xl';
      default:
        return 'text-4xl md:text-5xl';
    }
  };

  return (
    <header className={cn("text-center rtl", className)}>
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          getTextSize(),
          "font-bold bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text"
        )}
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          {Array.isArray(subtitle) ? (
            subtitle.map((line, index) => (
              <p key={index} className="mb-1 last:mb-0">
                {line}
              </p>
            ))
          ) : (
            <p>{subtitle}</p>
          )}
        </motion.div>
      )}
    </header>
  );
}
