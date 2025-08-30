import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Add SealQuestionIcon component
const SealQuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="m23.158,9.879h0l-2.158-2.158v-1.721c0-1.654-1.346-3-3-3h-1.721l-2.157-2.157c-1.134-1.133-3.11-1.133-4.243,0l-2.158,2.157h-1.721c-1.654,0-3,1.346-3,3v1.721l-2.158,2.158c-1.168,1.17-1.168,3.072,0,4.242l2.158,2.158v1.721c0,1.654,1.346,3,3,3h1.721l2.157,2.157c.567.566,1.32.879,2.122.879s1.555-.312,2.121-.879l2.158-2.157h1.721c1.654,0,3-1.346,3-3v-1.721l2.158-2.158c1.168-1.17,1.168-3.072,0-4.242Zm-1.415,2.828l-2.451,2.451c-.188.188-.293.441-.293.707v2.135c0,.552-.449,1-1,1h-2.135c-.265,0-.52.105-.707.293l-2.451,2.45c-.377.379-1.036.379-1.414,0l-2.451-2.45c-.188-.188-.442-.293-.707-.293h-2.135c-.551,0-1-.448-1-1v-2.135c0-.266-.105-.52-.293-.707l-2.45-2.451c-.39-.39-.39-1.024,0-1.414l2.451-2.451c.188-.188.293-.441.293-.707v-2.135c0-.552.449-1,1-1h2.135c.265,0,.52-.105.707-.293l2.451-2.45c.377-.379,1.036-.379,1.414,0l2.451,2.45c.188.188.442.293.707.293h2.135c.551,0,1,.448,1,1v2.135c0,.266.105.52.293.707l2.45,2.451c.39.39.39,1.024,0,1.414Zm-6.791-3.242c.223,1.272-.382,2.543-1.506,3.164-.188.103-.447.563-.447.876v.495c0,.553-.448,1-1,1s-1-.447-1-1v-.495c0-1.033.637-2.163,1.481-2.628.29-.159.595-.535.502-1.066-.069-.392-.402-.725-.793-.793-.306-.057-.602.021-.832.216-.228.19-.358.47-.358.767,0,.553-.448,1-1,1s-1-.447-1-1c0-.889.391-1.727,1.072-2.299.68-.572,1.578-.814,2.463-.653,1.209.211,2.204,1.205,2.417,2.417Zm-1.453,8.035c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Z"/>
  </svg>
);

const tips = [
  "מדברים בסדר - מדברים עם הסוכנים לפי הסדר שלהם!",
  "שיחה לפני תשובה - לפני שאתם עונים לסוכן דונו בשאלות שלו יחד",
  "זה שאינה יודעת לשואל יבנה לכם את התוכן למצגת אז דייקו איתו את הסיפור",
  "תתאימו אליכם - אתם תמיד יכולים לדייק את השאלות וצרכים במהלך השיחות",
  "הטיפים תמיד יהיו זמינים לכם במסך השיחה, בכפתור "
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
};

interface TipsSectionProps {
  onContinue: () => void;
}

export default function TipsSection({ onContinue }: TipsSectionProps) {
  return (
    <div className="py-4 w-full max-w-[70%] mx-auto">
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold text-center mb-6 rtl"
        dir="rtl"
      >
        <span className="inline-block">כמה טיפים שכדאי לזכור :</span>
      </motion.h2>
      
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3 mx-auto bg-white/5 backdrop-blur-sm p-6 rounded-lg"
        dir="rtl"
      >
        {tips.map((tip, index) => (
          <motion.li 
            key={index}
            variants={itemVariants}
            className="flex rtl overflow-hidden"
            dir="rtl"
          >
            <span className="text-primary ml-2 flex-shrink-0">•</span>
            <span>
              {index === tips.length - 1 ? (
                <>
                  {tip.split("בכפתור")[0]}
                  בכפתור{" "}
                  <span className="inline-flex items-center align-middle mx-1 bg-primary/10 rounded-full p-1 border border-primary/30">
                    <SealQuestionIcon />
                  </span>
                </>
              ) : (
                tip
              )}
            </span>
          </motion.li>
        ))}
      </motion.ul>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 text-center"
        dir="rtl"
      >
        <p className="text-2xl font-bold mb-4 rtl"><span className="inline-block">מוכנים ??</span></p>
        <p className="text-xl mb-6 rtl">בואו נצלול פנימה, נגלה את הקסם של הבינה המלאכותית, ונוביל יחד את המהפכה הדיגיטלית</p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="mt-4 text-center"
      >
        <Button 
          asChild
          size="lg" 
          variant="default"
          className="mx-auto px-10 py-8 rtl text-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          style={{ 
            background: "linear-gradient(45deg, #4285F4, #9266CC)",
            border: "none"
          }}
        >
          <Link to="/challenge">
            {"להתחיל את המסע"}
            <ArrowLeft className="mr-3 w-8 h-8" />
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
