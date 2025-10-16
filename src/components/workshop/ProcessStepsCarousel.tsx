import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Process steps with images
const processSteps = [
  {
    id: 1,
    title: "בחירת אתגר",
    subtitle: "בחרו אתגר להתמקד בו",
    image: "/1.webp" // Directly in public folder
  },
  {
    id: 2,
    title: "סוכן החכם - שאלות",
    subtitle: "אפיון וזיקוק האתגר",
    image: "/2.webp" // First bot image
  },
  {
    id: 3,
    title: "סוכן הפריצת גבולות - יצירתיות",
    subtitle: "העלאת רעיונות לפתרון",
    image: "/2.webp" // Second bot image
  },
  {
    id: 4,
    title: "סוכן התם - הטמעה",
    subtitle: "תכנון פיילוט",
    image: "/2.webp" // Third bot image
  },
  {
    id: 5,
    title: "סיכום",
    subtitle: "הצגת הפתרון",
    image: "/5.webp" // Summary page image
  }
];

interface ProcessStepsCarouselProps {
  onComplete: () => void;
}

export default function ProcessStepsCarousel({ onComplete }: ProcessStepsCarouselProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  const handleNext = () => {
    if (currentStep < processSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };
  
  const step = processSteps[currentStep];
  
  // Single orange color for all step numbers
  const stepColor = "bg-orange-500";
  
  return (
    <div className="flex flex-col items-center justify-center max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={`step-${currentStep}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7 }}
          className="text-center w-full"
        >
          {/* Number centered above the text */}
          <div className="flex flex-col items-center justify-center mb-4">
            <div className={`${stepColor} w-10 h-10 rounded-full mb-3 flex-shrink-0 flex items-center justify-center font-bold text-white text-lg`}>
              {currentStep + 1}
            </div>
            <h2 className="text-xl font-bold rtl">
              {step.title}
            </h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-4 mx-auto max-w-md overflow-hidden rounded-lg shadow-lg border border-primary/30"
          >
            <img
              src={step.image}
              alt={`Step ${currentStep + 1}`}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6"
      >
        <Button
          onClick={handleNext}
          size="lg"
          className="mx-auto px-8 py-6 rtl"
        >
          {currentStep === processSteps.length - 1 ? "הבנתי, בואו נמשיך" : "הבא"}
          <ArrowLeft className="mr-2 w-6 h-6" />
        </Button>
      </motion.div>
    </div>
  );
}