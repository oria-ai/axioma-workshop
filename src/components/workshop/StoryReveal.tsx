import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const storyLines = [
  "נוגעים באצבעות הבינה",
  "?איך בינה מלאכותית עוזרת לנו באתגרי היום יום",
  "!שאלה מעולה",
  "בשביל לענות עליה, יצרו לכם 4 אתגרים ואת נבחרת הסוכנים שתעזור לכם : לקלף בעיות, לשאול את השאלות הנכונות, להעלות פתרונות, לבנות תוכנית פעולה ולהוציא אותה לפועל",
  "??לא בטוחים",
];

// Define custom delays for specific lines (in milliseconds)
const lineDelays = {
  3: 4000, // Extra delay after the long sentence (4th item, index 3)
  4: 3000, // Extra delay after "לא בטוחים" (5th item, index 4)
};

interface StoryRevealProps {
  onContinue: () => void;
}

export default function StoryReveal({ onContinue }: StoryRevealProps) {
  const [visibleLines, setVisibleLines] = useState(1);
  
  useEffect(() => {
    if (visibleLines < storyLines.length) {
      const currentLineIndex = visibleLines - 1;
      // Use the custom delay if defined for this line, otherwise use default 2000ms
      const delay = lineDelays[currentLineIndex] || 2000;
      
      const timer = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, delay);
      
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);
  
  return (
    <div className="flex flex-col gap-6 items-center justify-center text-center max-w-3xl mx-auto my-10">
      {storyLines.slice(0, visibleLines).map((line, index) => (
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`text-${index === 0 ? "4xl" : "2xl"} font-bold`}
        >
          {line}
        </motion.p>
      ))}
      
      {visibleLines >= storyLines.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <Button 
            onClick={onContinue}
            size="lg" 
            className="text-xl px-8 py-6 mt-6 rtl"
          >
            בואו ננסה! 
            <ArrowLeft className="mr-2 w-6 h-6" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
