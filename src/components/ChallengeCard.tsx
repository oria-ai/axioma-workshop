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
  
  const colorClasses = {
    blue: "from-incubator-blue/20 to-incubator-blue/5 hover:from-incubator-blue/30 hover:to-incubator-blue/10 border-incubator-blue/30",
    purple: "from-incubator-purple/20 to-incubator-purple/5 hover:from-incubator-purple/30 hover:to-incubator-purple/10 border-incubator-purple/30",
    orange: "from-incubator-orange/20 to-incubator-orange/5 hover:from-incubator-orange/30 hover:to-incubator-orange/10 border-incubator-orange/30",
    teal: "from-incubator-teal/20 to-incubator-teal/5 hover:from-incubator-teal/30 hover:to-incubator-teal/10 border-incubator-teal/30",
  };

  const iconColorClasses = {
    blue: "bg-incubator-blue text-white",
    purple: "bg-incubator-purple text-white",
    orange: "bg-incubator-orange text-white",
    teal: "bg-incubator-teal text-white",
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
          "glass-card border p-6 rtl cursor-pointer bg-gradient-to-b shadow-lg rounded-xl",
          colorClasses[color],
          className
        )}
        onClick={handleCardClick}
      >
        <div className="flex items-center gap-4 mb-4">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center",
            iconColorClasses[color]
          )}>
            {icon}
          </div>
          <div className="flex flex-col">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <p className="text-muted-foreground">{description}</p>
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
