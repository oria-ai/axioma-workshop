import { useState } from "react";
import BlobBackground from "@/components/BlobBackground";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TipsSection from "@/components/workshop/TipsSection";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Header from "@/components/Header";

export default function NewOpening() {
  const navigate = useNavigate();
  const [showTipsDialog, setShowTipsDialog] = useState(false);
  const [showDesignThinkingDialog, setShowDesignThinkingDialog] = useState(false);
  
  const handleContinue = () => {
    localStorage.setItem("tipsIconVisible", "true");
    setShowTipsDialog(false);
    navigate("/old-workshop");
  };

  const gradientTextClass = "bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text font-bold";
  const clickableGradientClass = "bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text font-bold cursor-pointer hover:opacity-80 transition-opacity";

  return (
    <BlobBackground>
      {/* Floating Logos header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between ltr px-5 py-4">
        <div className="flex-shrink-0">
          <img 
            src="/maarach.png" 
            alt="מערך הדיגיטל הלאומי" 
            className="h-16 w-auto"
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
      
      <div className="container min-h-screen rtl relative p-0 m-0 max-w-none">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header Section */}
          <div className="mb-8 text-center pt-10">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
              פתרון אתגרי המערך באמצעות סוכני AI
            </h1>
          </div>
            
          <div className="glass-card p-4 mb-6 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl">
            <p className="text-lg leading-relaxed mb-3">
              מוכנים לצאת לדרך?<br></br>שכחו מכל מה שידעתם על תהליכי חשיבה. מעכשיו, אתם לא לבד. צוות של סוכנים דיגיטליים כאן כדי להיות מכפיל כוח ולהקפיץ את היכולות שלכם לשלב הבא. הם ילוו אתכם צעד אחר צעד במשימה, ידריכו, יאתגרו ויעזרו לכם להגיע לפתרון מדהים.
            </p>
            <p className="text-lg leading-relaxed mb-3">
            <span className={gradientTextClass}>אז מה זה סוכן AI?</span><br></br>זה עוזר דיגיטלי שתוכנת במיוחד למשימה שלפניכם. הוא לא מבזבז זמן על הקדמות מיותרות. הוא מומחה אמיתי שמחכה שתתחילו להתייעץ איתו כדי להתניע את התהליך.
            </p>
            <p className="text-xl font-bold mt-4">
            המסע מתחיל עכשיו!
            </p>
            <p className="text-lg leading-relaxed">
            במסע הזה נשתמש בתהליך שנקרא <span onClick={() => setShowDesignThinkingDialog(true)} className={clickableGradientClass}>Design Thinking</span>, שכולו סביב יצירה של פתרונות חדשניים לאתגרי יום-יום. אנחנו נתקדם ביחד בארבעה שלבים, שבכל אחד מהם יחכה לכם סוכן מיוחד שיעזור לכם לפצח את האתגר.     
            </p>
          </div>
          
          <div className="flex justify-center mt-8 mb-16">
          <Button
                size="lg"
                className="mx-auto px-10 py-8 rtl text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all bg-[linear-gradient(45deg,#4285F4,#9266CC)] border-none"
                onClick={() => navigate("/workshop")}
              >
              לשלבי התהליך
              <ArrowLeft className="mr-3 w-8 h-8" />
            </Button>
          </div>
        </motion.div>
      </div>

      <Dialog open={showTipsDialog} onOpenChange={setShowTipsDialog}>
        <DialogContent className="w-[70vw] max-w-[70vw] h-[90vh] p-0 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl flex items-center justify-center mx-auto">
          <DialogTitle className="sr-only">טיפים לסדנה</DialogTitle>
          <TipsSection onContinue={handleContinue} />
        </DialogContent>
      </Dialog>

      <Dialog open={showDesignThinkingDialog} onOpenChange={setShowDesignThinkingDialog}>
        <DialogContent className="w-auto max-w-2xl h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <div className="flex flex-col items-center w-full">
            <DialogTitle className="text-3xl font-bold my-4 text-center bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
              Design Thinking
            </DialogTitle>
            <div className="glass-card p-6 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl w-full">
              <p className="text-xl leading-relaxed mb-6 text-right">
                כדי לעמוד במשימה של הצגת פיתרון לאתגר, תעברו את השלבים הבאים. השלבים האלו הם חלק מתהליך שלם שנקרא <span className="bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text font-bold">Design Thinking</span>
              </p>
              <p className="font-bold text-xl mb-4 text-right">שלבי העבודה הם:</p>
              <ol className="list-decimal pr-6 space-y-3 mb-2">
                <li>דיוק האתגר – מציאת מקרה ספציפי שנרצה להתמקד בו.</li>
                <li>מציאת פתרון חדשני, יצירתי וישים.</li>
                <li>MVP – בניית מוצר ראשוני לבחינה לפיילוט של הפתרון.</li>
                <li>פיץ' – איך לספר "ולמכור" את סיפור הפתרון.</li>
              </ol>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </BlobBackground>
  );
}
