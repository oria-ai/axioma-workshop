import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BotCardProps {
  name: string | ReactNode;
  icon: ReactNode;
  subtitle?: string;
  isActive?: boolean;
  delay?: number;
  className?: string;
  index?: number;
  botId?: number;
  onClick?: () => void;
}

// Bot image placeholders mapped by ID
const botIcons: Record<number, string> = {
  1: "/1.png",    // ניתוח הבעיה
  2: "/2.png",     // פריצת גבולות
  3: "/3.png",      // תם
  4: "/4.png",    // סיפורים קצרים
  5: "/5.png"     // אליהו הנביא
};

export default function BotCard({
  name,
  icon,
  subtitle,
  isActive = false,
  delay = 0,
  className,
  index,
  botId,
  onClick
}: BotCardProps) {
  return (
    <div className="relative flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.03, y: -5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ 
          duration: 1.0, 
          delay, 
          type: "spring",
          stiffness: 500, 
          damping: 15
        }}
        className={cn(
          "glass-card p-4 flex flex-col items-center justify-start rounded-xl border border-muted/30 bg-white/50 backdrop-blur-sm w-[240px] h-[380px] relative shadow-md hover:shadow-lg",
          isActive && "ring-2 ring-primary",
          onClick && "cursor-pointer",
          className
        )}
        onClick={onClick}
      >
        {/* ID Number in top right corner */}
        {botId && botId !== 5 && (
          <div className="absolute top-0 right-0 w-7 h-7 flex items-center justify-center rounded-tr-xl rounded-bl-xl bg-primary text-white font-bold text-sm z-10">
            {botId}
          </div>
        )}
        
        {/* Bot name appears first (above image) */}
        <h3 className="text-xl text-center font-bold mb-4">{name}</h3>
        
        {/* Bot image */}
        <div className="w-24 h-24 rounded-lg overflow-hidden mb-6">
          <img 
            src={botId ? botIcons[botId] : "/placeholder.svg"} 
            alt={typeof name === 'string' ? `${name} icon` : "Bot icon"}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Subtitle - centered in remaining space */}
        {subtitle && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs leading-relaxed text-center font-bold text-muted-foreground">{subtitle}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
