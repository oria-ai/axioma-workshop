import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TipsSection from "@/components/workshop/TipsSection";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import SiteFooter from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";

export default function NewOpening() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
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
    <div className="min-h-screen relative" dir="rtl">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg2.png')" }}
      />
      
      <div className="relative z-10">
        {/* Header with logos - similar to Task page */}
        <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 h-[5.5rem]">
          <div className={`flex items-center ${isMobile ? 'justify-between' : 'justify-center relative'} h-full`}>
            {isMobile && (
              <img 
                src="/maarach.png" 
                alt="המערך הדיגיטל הלאומי" 
                className="h-10 w-auto cursor-pointer order-first"
                onClick={() => navigate('/')}
              />
            )}
            
            <h1 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold text-gray-700`}>
              המסע לפתרון אתגרים
            </h1>
            
            {isMobile ? (
              <img 
                src="/isra_ractangle.png" 
                alt="ישראל דיגיטלית" 
                className="h-10 w-auto cursor-pointer"
                onClick={() => navigate('/')}
              />
            ) : (
              <div className="absolute right-0 flex items-center gap-4 h-full">
                <img 
                  src="/maarach.png" 
                  alt="המערך הדיגיטל הלאומי" 
                  className="h-12 w-auto cursor-pointer"
                  onClick={() => navigate('/')}
                />
                <div className="h-8 w-px bg-gray-300" />
                <img 
                  src="/isra_ractangle.png" 
                  alt="ישראל דיגיטלית" 
                  className="h-12 w-auto cursor-pointer"
                  onClick={() => navigate('/')}
                />
              </div>
            )}
          </div>
        </header>

        {/* Main content */}
        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
          <div className="flex-1 p-6 overflow-x-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-grow flex flex-col items-center justify-center"
            >
              {/* Button and Text Section */}
              <div className={`flex ${isMobile ? 'flex-col items-center' : 'items-start justify-center gap-10'} mb-10 max-w-5xl mx-auto`}>
                {/* Header and Body Text */}
                <div className="text-right max-w-xl">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#192846' }}>
                    מוכנים לצאת לדרך?
                  </h1>
                  <p className="text-lg leading-relaxed font-semibold" style={{ color: '#192846' }}>
                    שכחו מכל מה שידעתם על תהליכי חשיבה. מעכשיו, אתם לא לבד. צוות של סוכנים דיגיטליים כאן כדי להיות מכפיל כוח ולהקפיץ את היכולות שלכם לשלב הבא. הם ילוו אתכם צעד אחר צעד במשימה, ידריכו, יאתגרו ויעזרו לכם להגיע לפתרון מדהים.
                  </p>
                </div>

                {/* Call-to-Action Button - Hidden on mobile */}
                {!isMobile && (
                  <button
                    onClick={() => navigate("/workshop")}
                    className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 flex-shrink-0 mt-28 h-10 w-60"
                  >
                    לשלבי התהליך
                  </button>
                )}
              </div>

              {/* Two Cards Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
                {/* Blue Gradient Card */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/gamma.svg" 
                      alt="AI icon" 
                      className="w-5 h-5"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12">
                    <h2 className="text-xl font-bold mb-3 text-right">
                      אז מה זה סוכן AI?
                    </h2>
                    <p className="text-base leading-relaxed text-right">
                      זה עוזר דיגיטלי שתוכנת במיוחד למשימה שלפניכם. הוא לא מבזבז זמן על הקדמות מיותרות. הוא מומחה אמיתי שמחכה שתתחילו להתייעץ איתו כדי להתניע את התהליך.
                    </p>
                  </div>
                </motion.div>

                {/* Green Gradient Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #49B78A 0%, #36AEAF 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/hill.svg" 
                      alt="Tasks icon" 
                      className="w-5 h-5"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12">
                    <h2 className="text-xl font-bold mb-3 text-right">
                      המסע מתחיל!
                    </h2>
                    <p className="text-base leading-relaxed text-right">
                      במסע הזה נשתמש בתהליך שנקרא <span onClick={() => setShowDesignThinkingDialog(true)} className="font-bold cursor-pointer hover:opacity-80 transition-opacity underline">Design Thinking</span>, שכולו סביב יצירה של פתרונות חדשניים לאתגרי יום-יום. אנחנו נתקדם ביחד בארבעה שלבים, שבכל אחד מהם יחכה לכם סוכן מיוחד שיעזור לכם לפצח את האתגר.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Center Button Below Cards - Mobile Only */}
              {isMobile && (
                <div className="flex justify-center mt-10">
                  <button
                    onClick={() => navigate("/workshop")}
                    className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 h-10 w-60"
                  >
                    לשלבי התהליך
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <SiteFooter />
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
                <li>דיוק האתגר - מציאת מקרה ספציפי שנרצה להתמקד בו.</li>
                <li>מציאת פתרון חדשני, יצירתי וישים.</li>
                <li>MVP - בניית מוצר ראשוני לבחינה לפיילוט של הפתרון.</li>
                <li>פיץ' - איך לספר "ולמכור" את סיפור הפתרון.</li>
              </ol>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
