import { ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface ChallengeDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription?: string;
  ask?: string;
  icon: ReactNode;
  color: "blue" | "purple" | "orange" | "teal";
  showProceedButton?: boolean;
  onProceed?: () => void;
  className?: string;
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

export default function ChallengeDialog({
  isOpen,
  onOpenChange,
  title,
  subtitle,
  description,
  detailedDescription,
  ask,
  icon,
  color,
  showProceedButton = false,
  onProceed,
  className,
  useCase,
  solutionExample,
  id,
  isOpenChallenge = false,
}: ChallengeDialogProps) {
  const navigate = useNavigate();
  const [showUseCase, setShowUseCase] = useState(false);
  
  const iconColorClasses = {
    blue: "bg-incubator-blue text-white",
    purple: "bg-incubator-purple text-white",
    orange: "bg-incubator-orange text-white",
    teal: "bg-incubator-teal text-white",
  };
  
  const handleProceed = () => {
    if (onProceed) {
      onProceed();
    } else {
      // Save challenge to localStorage to use throughout the app
      localStorage.setItem("ideaIncubatorChallenge", JSON.stringify({
        id,
        title,
        subtitle,
        description,
        detailedDescription,
        ask,
        useCase,
        solutionExample
      }));
      
      // Close dialog and navigate to process page
      onOpenChange(false);
      navigate("/process");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className={cn("glass-card max-w-4xl w-[90vw] rtl", className)}>
        <DialogHeader className="flex flex-row items-center gap-4 text-right">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center",
            iconColorClasses[color]
          )}>
            {icon}
          </div>
          <div>
            <DialogTitle className="text-2xl text-right">{title}</DialogTitle>
            <p className="text-sm text-muted-foreground text-right">{subtitle}</p>
            <DialogDescription className="text-md text-right">{description}</DialogDescription>
          </div>
        </DialogHeader>
        
        <div className="space-y-4 mt-2">
          {isOpenChallenge ? (
            <div className="glass-card bg-background/80 p-4">
              <h3 className="text-lg font-bold mb-2 text-right">כללים לבחירת אתגר</h3>
              <div className="text-muted-foreground text-right whitespace-pre-line">
                {detailedDescription || "כללים לבחירת אתגר יופיעו כאן."}
              </div>
            </div>
          ) : (
            <>
              <Collapsible 
                open={!showUseCase} 
                onOpenChange={(open) => setShowUseCase(!open)}
                className="glass-card bg-background/80"
              >
                <CollapsibleContent className="p-4">
                  <h3 className="text-lg font-bold mb-2 text-right">תיאור מפורט</h3>
                  <p className="text-muted-foreground text-right">{detailedDescription || "תיאור מפורט של האתגר יופיע כאן, כולל הרקע, המטרות והתוצאות הרצויות."}</p>
                </CollapsibleContent>
                
                {!showUseCase && (
                  <div className="flex justify-center py-2">
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="bg-background/50 border-dashed"
                        onClick={() => setShowUseCase(true)}
                      >
                        רוצים דוגמא למקרה בוחן?
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                )}
              </Collapsible>
              
              <Collapsible 
                open={showUseCase} 
                onOpenChange={setShowUseCase}
                className={cn("glass-card bg-background/80", !showUseCase && "hidden")}
              >
                {useCase && (
                  <CollapsibleContent className="p-4">
                    <h3 className="text-lg font-bold mb-2 text-right">{useCase.title || "מקרה בוחן"}</h3>
                    <p className="text-muted-foreground text-right">{useCase.description}</p>
                    
                    {solutionExample && (
                      <div className="mt-4 pt-4 border-t border-border/30">
                        <h3 className="text-lg font-bold mb-2 text-right">{solutionExample.title || "דוגמה לפתרון"}</h3>
                        <p className="text-muted-foreground text-right">{solutionExample.description}</p>
                      </div>
                    )}
                  </CollapsibleContent>
                )}
                
                {showUseCase && (
                  <div className="flex justify-center py-2">
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline"
                        className="bg-background/50 border-dashed"
                        onClick={() => setShowUseCase(false)}
                      >
                        חזרה לתיאור מפורט
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                )}
              </Collapsible>
            </>
          )}
        </div>
        
        {showProceedButton && (
          <DialogFooter className="mt-4 flex justify-center sm:justify-center gap-2">
            <Button 
              className="btn-primary min-w-[200px]"
              onClick={handleProceed}
            >
              להמשך התהליך
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
