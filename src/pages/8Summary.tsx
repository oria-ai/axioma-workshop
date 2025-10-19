import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Header from "@/components/Header";
import BlobBackground from "@/components/BlobBackground";
import InstructionsSection from "@/components/summary/InstructionsSection";
import SolutionSummary from "@/components/summary/SolutionSummary";
import ActionButtons from "@/components/summary/ActionButtons";
import FileUploadDialog from "@/components/summary/FileUploadDialog";
import FeedbackDialog from "@/components/summary/FeedbackDialog";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Custom header component to control subtitle visibility
const CustomHeader = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <header className="text-center rtl mb-2 py-4">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text"
      >
        סיכום
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 0.7 } : {}}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="mt-4 text-lg text-foreground max-w-2xl mx-auto"
      >
        כל הכבוד! השלמתם את סדנת Design Thinking.
        <br />
        ועכשיו נהפוך את הפיץ' למצגת מדהימה!
      </motion.p>
    </header>
  );
};

export default function Summary() {
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState({
    title: "הגדירו את האתגר",
    description: "אנא הגדירו את האתגר בעמוד הקודם.",
  });
  
  // Dialog states
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isFeedbackDialogOpen, setIsFeedbackDialogOpen] = useState(false);
  
  // Load challenge data from localStorage
  useEffect(() => {
    const savedChallenge = localStorage.getItem("ideaIncubatorChallenge");
    if (savedChallenge) {
      setChallenge(JSON.parse(savedChallenge));
    } else {
      // Redirect to challenge page if no challenge is defined
      navigate("/challenge");
    }
  }, [navigate]);
  
  const handleDownload = () => {
    // Get the summary text using the same function used for copying
    const summary = getSummaryText();
    
    // Create a Blob and download it
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `סיכום-${challenge.title.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success("הסיכום הורד בהצלחה!");
  };

  // Generate summary text for copying
  const getSummaryText = () => {
    // Load only the refinement bot's conclusion
    const refinementConclusion = localStorage.getItem("ideaIncubator_refinement_conclusion");
    let refinementContent = "";
    let hasValidConclusion = false;

    try {
      if (refinementConclusion) {
        const parsed = JSON.parse(refinementConclusion);
        refinementContent = parsed.content || "";
        hasValidConclusion = refinementContent.trim() !== "";
      }
    } catch (error) {
      console.error("Error parsing refinement conclusion:", error);
    }

    return hasValidConclusion 
      ? refinementContent
      : "טרם הושלם תהליך שיפור וחידוד הרעיון.";
  };

  const handleUploadClick = () => {
    setIsUploadDialogOpen(true);
  };

  const handleFileSubmit = (selectedFile: File | null, groupName: string) => {
    if (selectedFile && groupName.trim()) {
      // Don't close the dialog anymore
      // setIsUploadDialogOpen(false);
      toast.success(`הקובץ ${selectedFile.name} הועלה בהצלחה עבור קבוצת ${groupName}!`);
      // No longer opening feedback dialog as we now show QR code in the upload dialog
      // setIsFeedbackDialogOpen(true);
    } else {
      toast.error("הפתרון נשלח לשיפוט");
    }
  };

  const handleFeedbackSubmit = (feedback: string) => {
    if (feedback.trim()) {
      toast.success("תודה על המשוב שלך!");
    } else {
      toast.success("המשוב התקבל!");
    }
    setIsFeedbackDialogOpen(false);
  };
  
  return (
    <BlobBackground>
      {/* Floating Logos header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between ltr px-5 py-4">
        <div className="flex-shrink-0">
          <img 
            src="/maarach.png" 
            alt="המערך הדיגיטל הלאומי" 
            className="h-20 w-auto"
          />
        </div>

        <div className="flex-shrink-0">
          <img 
            src="/isra_ractangle.png" 
            alt="ישראל דיגיטלית" 
            className="h-16 w-auto"
          />
        </div>
      </div>
      
      <div className="container min-h-screen px-4 py-2 flex flex-col rtl">
        <CustomHeader />
        
        <div className="flex-1 flex flex-col items-center py-0">
          <div className="glass-card p-6 max-w-3xl w-full">
            {/* Instructions Section */}
            <InstructionsSection />
            
            {/* Solution Summary Section */}
            <SolutionSummary />
            
            {/* Action Buttons */}
            <ActionButtons 
              onDownload={handleDownload}
              onUploadClick={handleUploadClick}
              getSummaryText={getSummaryText}
            />
          </div>
        </div>

        {/* Dialogs */}
        <FileUploadDialog 
          isOpen={isUploadDialogOpen}
          onOpenChange={setIsUploadDialogOpen}
          onSubmit={handleFileSubmit}
        />

        <FeedbackDialog 
          isOpen={isFeedbackDialogOpen}
          onOpenChange={setIsFeedbackDialogOpen}
          onSubmit={handleFeedbackSubmit}
        />
      </div>
    </BlobBackground>
  );
}
