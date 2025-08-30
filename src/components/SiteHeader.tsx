import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, Target, Lightbulb, BarChart3, Search, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import TipsPopover from "@/components/workshop/TipsPopover";

// Import SVG as React components
const SealQuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
    <path d="m23.158,9.879h0l-2.158-2.158v-1.721c0-1.654-1.346-3-3-3h-1.721l-2.157-2.157c-1.134-1.133-3.11-1.133-4.243,0l-2.158,2.157h-1.721c-1.654,0-3,1.346-3,3v1.721l-2.158,2.158c-1.168,1.17-1.168,3.072,0,4.242l2.158,2.158v1.721c0,1.654,1.346,3,3,3h1.721l2.157,2.157c.567.566,1.32.879,2.122.879s1.555-.312,2.121-.879l2.158-2.157h1.721c1.654,0,3-1.346,3-3v-1.721l2.158-2.158c1.168-1.17,1.168-3.072,0-4.242Zm-1.415,2.828l-2.451,2.451c-.188.188-.293.441-.293.707v2.135c0,.552-.449,1-1,1h-2.135c-.265,0-.52.105-.707.293l-2.451,2.45c-.377.379-1.036.379-1.414,0l-2.451-2.45c-.188-.188-.442-.293-.707-.293h-2.135c-.551,0-1-.448-1-1v-2.135c0-.266-.105-.52-.293-.707l-2.45-2.451c-.39-.39-.39-1.024,0-1.414l2.451-2.451c.188-.188.293-.441.293-.707v-2.135c0-.552.449-1,1-1h2.135c.265,0,.52-.105.707-.293l2.451-2.45c.377-.379,1.036-.379,1.414,0l2.451,2.45c.188.188.442.293.707.293h2.135c.551,0,1,.448,1,1v2.135c0,.266.105.52.293.707l2.45,2.451c.39.39.39,1.024,0,1.414Zm-6.791-3.242c.223,1.272-.382,2.543-1.506,3.164-.188.103-.447.563-.447.876v.495c0,.553-.448,1-1,1s-1-.447-1-1v-.495c0-1.033.637-2.163,1.481-2.628.29-.159.595-.535.502-1.066-.069-.392-.402-.725-.793-.793-.306-.057-.602.021-.832.216-.228.19-.358.47-.358.767,0,.553-.448,1-1,1s-1-.447-1-1c0-.889.391-1.727,1.072-2.299.68-.572,1.578-.814,2.463-.653,1.209.211,2.204,1.205,2.417,2.417Zm-1.453,8.035c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Z"/>
  </svg>
);

export interface Step {
  id: number;
  name: string;
  path: string;
  icon?: React.ReactNode;
  visited?: boolean;
}

interface SiteHeaderProps {
  steps: Step[];
  currentStepId: number;
  className?: string;
}

export default function SiteHeader({
  steps,
  currentStepId,
  className,
}: SiteHeaderProps) {
  const location = useLocation();
  const [showTipsIcon, setShowTipsIcon] = useState(false);
  
  // Determine if we're in the task flow or workshop flow
  const isTaskFlow = location.pathname.includes('/task');
  
  // Show tips icon only in workshop flow
  useEffect(() => {
    setShowTipsIcon(!isTaskFlow && localStorage.getItem("tipsIconVisible") === "true");
  }, [isTaskFlow]);

  const handleContinueFromTips = () => {
    // Navigate to challenge page (handled by TipsPopover when user clicks "Continue")
    // No navigation needed here since we use the icon only for reopening the tips
  };
  
  // Get icon for each step
  const getStepIcon = (step: Step) => {
    // If a custom icon is provided, use it
    if (step.icon) {
      return step.icon;
    }
    
    // Otherwise use the default icons
    switch(step.id) {
      case 1: return <Sparkles size={19} />;
      case 2: return <Target size={19} />;
      case 3: return <SealQuestionIcon />;
      case 4: return <Lightbulb size={19} />;
      case 5: return <BarChart3 size={19} />;
      case 6: return <Search size={19} />;
      case 7: return <Trophy size={19} />;
      default: return step.id;
    }
  };
  
  // Updated getStepLink function to handle navigation based on the flow
  const getStepLink = (step: Step) => {
    if (isTaskFlow && step.id === 1) {
      return '/';
    } else if (!isTaskFlow && step.id === 1) {
      // For workshop flow, step 1 should link to OldWorkshop page
      return '/intro';
    }
    return step.path;
  };

  return (
    <header className={cn("bg-background/70 backdrop-blur-md py-2 sticky top-0 z-50 border-b border-primary/10", className)}>
      <div className="container px-1">
        {/* Wrapper with LTR direction to ensure correct visual positioning */}
        <div className="flex items-center justify-between ltr px-5">
          {/* Right logo - Digital Maarach logo */}
          <div className="flex-shrink-0 z-10">
            <img 
              src="/maarach.png" 
              alt="המערך הדיגיטל הלאומי" 
              className="h-16 w-auto"
            />
          </div>

          {/* Center the steps group */}
          <div className="flex-1 flex justify-center mx-4">
            {/* Steps container with relative positioning */}
            <div className="w-[700px] relative h-20 rtl">
              {steps.map((step) => {
                const isCompleted = step.id < currentStepId;
                const isCurrent = step.id === currentStepId;
                const isVisited = step.visited !== undefined ? step.visited : isCompleted || isCurrent;
                
                // Calculate position percentage (100% for first step, 0% for last step) - RTL order
                const position = 100 - ((step.id - 1) * (100 / (steps.length - 1)));
                
                return (
                  step.id <= 2 ? (
                    <Link 
                      key={step.id}
                      to={getStepLink(step)}
                      className={cn(
                        "absolute flex flex-col items-center cursor-pointer transition-all duration-300",
                        !isVisited && "opacity-40"
                      )}
                      style={{ 
                        left: `${position}%`, 
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ 
                          scale: isCurrent ? 1.1 : 1
                        }}
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors", 
                          step.icon ? "" : (
                            isCurrent ? "bg-incubator-blue text-white" : 
                            isCompleted ? "bg-incubator-blue/20 text-incubator-blue border-2 border-incubator-blue" : 
                            "bg-gray-100 text-gray-400 border-2 border-gray-300"
                          )
                        )}
                      >
                        {getStepIcon(step)}
                      </motion.div>
                      
                      <span className={cn(
                        "mt-1.5 text-xs font-medium whitespace-nowrap px-2 py-0.5 rounded-full transition-colors",
                        isCurrent ? "bg-incubator-blue text-white" : 
                        isCompleted ? "bg-incubator-blue/20 text-incubator-blue" : 
                        "bg-gray-100 text-gray-400"
                      )}>
                        {step.name}
                      </span>
                    </Link>
                  ) : (
                    <div 
                      key={step.id}
                      className={cn(
                        "absolute flex flex-col items-center transition-all duration-300",
                        !isVisited && "opacity-40"
                      )}
                      style={{ 
                        left: `${position}%`, 
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ 
                          scale: isCurrent ? 1.1 : 1
                        }}
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors", 
                          step.icon ? "" : (
                            isCurrent ? "bg-incubator-blue text-white" : 
                            isCompleted ? "bg-incubator-blue/20 text-incubator-blue border-2 border-incubator-blue" : 
                            "bg-gray-100 text-gray-400 border-2 border-gray-300"
                          )
                        )}
                      >
                        {getStepIcon(step)}
                      </motion.div>
                      
                      <span className={cn(
                        "mt-1.5 text-xs font-medium whitespace-nowrap px-2 py-0.5 rounded-full transition-colors",
                        isCurrent ? "bg-incubator-blue text-white" : 
                        isCompleted ? "bg-incubator-blue/20 text-incubator-blue" : 
                        "bg-gray-100 text-gray-400"
                      )}>
                        {step.name}
                      </span>
                    </div>
                  )
                );
              })}
            </div>
          </div>

          {/* Left logo - Israel Digital logo */}
          <div className="flex-shrink-0 z-10">
            <img 
              src="/isra_ractangle.png" 
              alt="ישראל דיגיטלית" 
              className="h-12 w-auto"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
