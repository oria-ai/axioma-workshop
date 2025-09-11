import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export interface TimelineStep {
  id: number;
  title: string;
  isActive: boolean;
  isCompleted: boolean;
  onClick?: () => void;
  icon?: ReactNode;      // Add support for custom icon
  customStyle?: boolean; // Add support for custom styling
  wholeStepClickable?: boolean; // Add support for making the whole step clickable
}

interface ProcessTimelineProps {
  steps: TimelineStep[];
  className?: string;
}

export default function ProcessTimeline({ steps, className }: ProcessTimelineProps) {
  return (
    <div className={cn("flex justify-between items-start w-full rtl py-3.5 px-12", className)}>
      {steps.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex flex-col items-center max-w-[110px]",
              (item.onClick || item.wholeStepClickable) && "cursor-pointer"
            )}
            onClick={item.wholeStepClickable ? item.onClick : undefined}
          >
          {/* Circle with number or custom icon */}
          {item.customStyle && item.icon ? (
            // Custom icon without circle
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: item.isActive ? 1.1 : 1 }}
                className={cn(
                  "flex items-center justify-center",
                  item.id === 7 ? "w-6 h-6 md:w-7 md:h-7 mt-[3px]" : "w-8 h-8 md:w-9 md:h-9",
                  item.wholeStepClickable && "cursor-inherit",
                  !item.wholeStepClickable && item.onClick && "cursor-pointer",
                  !item.wholeStepClickable && !item.onClick && "cursor-default"
                )}
                onClick={!item.wholeStepClickable && item.onClick ? (e) => {
                  e.stopPropagation();
                  item.onClick && item.onClick();
                } : undefined}
              >
              {item.icon}
            </motion.div>
          ) : (
            // Standard circle with number
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: item.isActive ? 1.1 : 1 }}
                className={cn(
                  "rounded-full flex items-center justify-center text-sm font-bold relative shadow-md",
                  item.isActive ? "bg-incubator-blue text-white" :
                  item.isCompleted ? "bg-incubator-blue/20 text-incubator-blue border-2 border-incubator-blue" :
                  "bg-gray-100 text-gray-400 border-2 border-gray-300",
                  item.id === 7 ? "w-7 h-7 md:w-8 md:h-8 mt-[3px]" : "w-8 h-8 md:w-9 md:h-9",
                  item.wholeStepClickable && "cursor-inherit",
                  !item.wholeStepClickable && item.onClick && "cursor-pointer",
                  !item.wholeStepClickable && !item.onClick && "cursor-default"
                )}
                onClick={!item.wholeStepClickable && item.onClick ? (e) => {
                  e.stopPropagation();
                  item.onClick && item.onClick();
                } : undefined}
              >
              {item.icon || item.id}
            </motion.div>
          )}
          
          {/* Title area */}
          <div className="mt-2 text-center">
            {/* Special handling for the workshop title (id 7) */}
            {item.id === 7 ? (
              <div
                className={cn(
                  "text-xs font-bold w-full",
                  item.isActive ? "text-primary" : "text-muted-foreground",
                  item.onClick && (
                    item.wholeStepClickable 
                      ? "hover:text-primary-foreground transition-colors" 
                      : "hover:text-primary-foreground transition-colors cursor-pointer"
                  )
                )}
                onClick={!item.wholeStepClickable && item.onClick ? (e) => {
                  e.stopPropagation();
                  item.onClick && item.onClick();
                } : undefined}
              >
                <div>המסע לפתרון</div>
                <div>אתגרים</div>
              </div>
            ) : (
              <>
                {/* Main title */}
                <div
                  className={cn(
                    "text-xs font-bold",
                    item.isActive ? "text-primary" : "text-muted-foreground",
                    item.onClick && (
                      item.wholeStepClickable 
                        ? "hover:text-primary-foreground transition-colors" 
                        : "hover:text-primary-foreground transition-colors cursor-pointer"
                    )
                  )}
                  onClick={!item.wholeStepClickable && item.onClick ? (e) => {
                    e.stopPropagation();
                    item.onClick && item.onClick();
                  } : undefined}
                >
                  {item.title.split('\n')[0]}
                </div>
                
                {/* Time text if present */}
                {item.title.includes('\n') && (
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {item.title.split('\n').slice(1).join(' ')}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
