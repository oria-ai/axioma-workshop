import { ReactNode, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import ChallengeDialog from "./ChallengeDialog";

interface ChallengeCardProps {
  title: string;
  subtitle: string;
  description: string;
  detailedDescription: string;
  ask?: string;
  icon: ReactNode;
  onClick: () => void;
  className?: string;
  color?: "blue" | "purple" | "orange" | "teal";
  useCase?: {
    title: string;
    description: string;
  };
  solutionExample?: {
    title: string;
    description: string;
  };
  id: string;
  isOpenChallenge?: boolean;
}

export default function ChallengeCard({
  title,
  subtitle,
  description,
  detailedDescription,
  ask,
  icon,
  onClick,
  className,
  color = "blue",
  useCase,
  solutionExample,
  id,
  isOpenChallenge = false,
}: ChallengeCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const gradientColors = {
    blue: { from: "#27A9E1", to: "#2191C2" },
    purple: { from: "#5857E1", to: "#3E74D4" },
    orange: { from: "#D3D82F", to: "#90C042" },
    teal: { from: "#49B78A", to: "#36AEAF" },
  };

  const iconGradientColors = {
    blue: { from: "#27A9E1", to: "#2191C2" },
    purple: { from: "#5857E1", to: "#3E74D4" },
    orange: { from: "#D3D82F", to: "#90C042" },
    teal: { from: "#49B78A", to: "#36AEAF" },
  };
  
  const handleCardClick = () => {
    setDialogOpen(true);
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.03, y: -5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
        className={cn(
          "border p-6 rtl cursor-pointer shadow-lg rounded-2xl text-white",
          className
        )}
        style={{
          background: `linear-gradient(180deg, ${gradientColors[color].from} 0%, ${gradientColors[color].to} 100%)`,
          borderRadius: '18px'
        }}
        onClick={handleCardClick}
      >
        {/* Card layout: icon centered at top, then title, then subtitle */}
        <div className="flex flex-col items-center text-center">
          {/* Icon */}
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-white text-gray-700"
          >
            {icon}
          </div>
          {/* Title */}
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          {/* Subtitle */}
          <p className="text-base mb-3">{subtitle}</p>
          {/* Description */}
          <p className="text-sm leading-relaxed">{description}</p>
        </div>
      </motion.div>
      
      <ChallengeDialog
        isOpen={dialogOpen}
        onOpenChange={setDialogOpen}
        title={title}
        subtitle={subtitle}
        description={description}
        detailedDescription={detailedDescription}
        ask={ask}
        icon={icon}
        color={color}
        showProceedButton={true}
        onProceed={onClick}
        useCase={useCase}
        solutionExample={solutionExample}
        id={id}
        isOpenChallenge={isOpenChallenge}
      />
    </>
  );
}
