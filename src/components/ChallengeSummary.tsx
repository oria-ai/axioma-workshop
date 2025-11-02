import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState, ReactNode, useEffect } from "react";
import ChallengeDialog from "./ChallengeDialog";
import { Leaf, Users, Rocket, Factory, Target, Zap, Server, ChevronsUp } from "lucide-react";

interface ChallengeSummaryProps {
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
}

interface UseCase {
  title: string;
  description: string;
}

interface SolutionExample {
  title: string;
  description: string;
}

export default function ChallengeSummary({
  title,
  description,
  className,
  titleClassName,
}: ChallengeSummaryProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailedDescription, setDetailedDescription] = useState<string>("");
  const [ask, setAsk] = useState<string>("");
  const [challengeId, setChallengeId] = useState<string>("");
  const [subtitle, setSubtitle] = useState<string>("");
  const [useCase, setUseCase] = useState<UseCase | undefined>(undefined);
  const [solutionExample, setSolutionExample] = useState<SolutionExample | undefined>(undefined);
  
  useEffect(() => {
    // Try to get the detailed description from localStorage
    try {
      const challengeData = localStorage.getItem("ideaIncubatorChallenge");
      if (challengeData) {
        const { 
          detailedDescription: storedDescription, 
          ask: storedAsk, 
          id: storedId,
          subtitle: storedSubtitle,
          useCase: storedUseCase,
          solutionExample: storedSolutionExample
        } = JSON.parse(challengeData);
        
        if (storedDescription) {
          setDetailedDescription(storedDescription);
        }
        if (storedAsk) {
          setAsk(storedAsk);
        }
        if (storedId) {
          setChallengeId(storedId);
        }
        if (storedSubtitle) {
          setSubtitle(storedSubtitle);
        }
        if (storedUseCase) {
          setUseCase(storedUseCase);
        }
        if (storedSolutionExample) {
          setSolutionExample(storedSolutionExample);
        }
      }
    } catch (error) {
      console.error("Error retrieving challenge data:", error);
    }
  }, []);
  
  // Determine a default icon and color based on challenge title or ID
  const getChallengeIcon = (): ReactNode => {
    // If we have a challenge ID, use it to determine the icon
    if (challengeId === "productivity") {
      return <img src="/up.svg" alt="up" className="w-5 h-5" />;
    } else if (challengeId === "fast-forward") {
      return <img src="/fast.svg" alt="fast" className="w-5 h-7" />;
    } else if (challengeId === "develop-delivery") {
      return <img src="/rocket.svg" alt="rocket" className="w-6 h-6" />;
    } else if (challengeId === "open-challenge") {
      return <img src="/tip.svg" alt="tip" className="w-6 h-6" />;
    } else if (challengeId === "cloud") {
      return <Server size={24} />;
    }
    
    // Fallback to title-based icon selection
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes("קיימות") || titleLower.includes("סביבתית")) {
      return <Leaf size={24} />;
    } else if (titleLower.includes("לקוח")) {
      return <Users size={24} />;
    } else if (titleLower.includes("חדשנות") || titleLower.includes("מוצרים")) {
      return <img src="/rocket.svg" alt="rocket" className="w-6 h-6" />;
    } else if (titleLower.includes("fast forward") || titleLower.includes("קדימה במלוא העוצמה")) {
      return <img src="/fast.svg" alt="fast" className="w-5 h-7" />;
    } else if (titleLower.includes("delivery") || titleLower.includes("develop")) {
      return <img src="/rocket.svg" alt="rocket" className="w-6 h-6" />;
    } else if (titleLower.includes("ענן") || titleLower.includes("cloud")) {
      return <Server size={24} />;
    } else if (titleLower.includes("פרודקטיביות") || titleLower.includes("productivity")) {
      return <img src="/up.svg" alt="up" className="w-5 h-5" />;
    } else if (titleLower.includes("ייצור") || titleLower.includes("תהליכי")) {
      return <Factory size={24} />;
    } else if (titleLower.includes("אתגר פתוח")) {
      return <img src="/tip.svg" alt="tip" className="w-6 h-6" />;
    } else {
      return <Target size={24} />;
    }
  };
  
  const getChallengeColor = (): "blue" | "purple" | "orange" | "teal" => {
    // If we have a challenge ID, use it to determine the color
    if (challengeId === "productivity") {
      return "teal";
    } else if (challengeId === "fast-forward") {
      return "purple";
    } else if (challengeId === "develop-delivery") {
      return "orange";
    } else if (challengeId === "open-challenge") {
      return "blue";
    } else if (challengeId === "cloud") {
      return "blue";
    }
    
    // Fallback to title-based color selection
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes("fast forward")) {
      return "purple";
    } else if (titleLower.includes("delivery") || titleLower.includes("develop")) {
      return "orange";
    } else if (titleLower.includes("ענן") || titleLower.includes("cloud")) {
      return "blue";
    } else if (titleLower.includes("פרודקטיביות") || titleLower.includes("productivity")) {
      return "teal";
    } else if (titleLower.includes("קיימות") || titleLower.includes("סביבתית")) {
      return "teal";
    } else if (titleLower.includes("לקוח")) {
      return "blue";
    } else if (titleLower.includes("חדשנות") || titleLower.includes("מוצרים")) {
      return "purple";
    } else if (titleLower.includes("ייצור") || titleLower.includes("תהליכי")) {
      return "orange";
    } else if (titleLower.includes("אתגר פתוח")) {
      return "blue";
    }
    return "blue";
  };

  const gradientColors = {
    blue: { from: "#27A9E1", to: "#2191C2" },
    purple: { from: "#5857E1", to: "#3E74D4" },
    orange: { from: "#D3D82F", to: "#90C042" },
    teal: { from: "#49B78A", to: "#36AEAF" },
  };
  
  const currentColor = getChallengeColor();

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn("glass-card p-6 max-w-3xl mx-auto rtl cursor-pointer", className)}
        onClick={() => setDialogOpen(true)}
      >
        <div className="flex items-center gap-4 mb-4">
          <div 
            className="w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center bg-white"
            style={{
              border: `3px solid transparent`,
              backgroundImage: `linear-gradient(white, white), linear-gradient(180deg, ${gradientColors[currentColor].from} 0%, ${gradientColors[currentColor].to} 100%)`,
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box'
            }}
          >
            {getChallengeIcon()}
          </div>
          <h2 className={cn("text-xl font-bold", titleClassName)}>{title}</h2>
        </div>
        <p className="text-muted-foreground whitespace-pre-line">{description}</p>
      </motion.div>
      
      <ChallengeDialog
        isOpen={dialogOpen}
        onOpenChange={setDialogOpen}
        title={title}
        subtitle={subtitle}
        description={description}
        detailedDescription={detailedDescription}
        icon={getChallengeIcon()}
        color={getChallengeColor()}
        showProceedButton={false}
        ask={ask}
        useCase={useCase}
        solutionExample={solutionExample}
        id={challengeId || "default-id"}
        isOpenChallenge={challengeId === "open-challenge"}
      />
    </>
  );
}
