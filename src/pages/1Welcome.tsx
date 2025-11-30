import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import SiteFooter from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";

export default function WelcomeOverview() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();
  
  // Get screen state from URL params
  const getScreenFromUrl = () => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('screen') === '2';
  };
  
  const [showSecondScreen, setShowSecondScreen] = useState(getScreenFromUrl());
  
  // Update state when URL changes
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    setShowSecondScreen(searchParams.get('screen') === '2');
  }, [location.search]);

  const handleNext = () => {
    if (!showSecondScreen) {
      // First click: show second screen via URL
      navigate('/?screen=2', { replace: true });
    } else {
      // Second click: navigate to tasks
      navigate('/task/0');
    }
  };

  return (
    <div 
      className="min-h-screen relative" 
      dir="rtl"
    >
      {/* Background image - always full opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/task.png')" }}
      />
      
      <div className="relative z-10">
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
            
            <h1 className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-gray-700`}>
              My Desk AI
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

        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
          <div className="flex-1 p-6 overflow-x-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-grow flex flex-col items-center justify-center"
            >
               {/* Button and Text Section - Only show on first screen */}
               {!showSecondScreen && (
                 <div className={`flex ${isMobile ? 'flex-col items-center' : 'items-start justify-center gap-10'} mb-10 max-w-5xl mx-auto`}>
                   {/* Header and Body Text */}
                   <div className="text-right max-w-xl">
                     <p className="text-xl md:text-2xl leading-relaxed font-semibold" style={{ color: '#192846' }}>
                       ברוכות וברוכים הבאים, בעוד רגע נצלול לפעילות אינטראקטיבית וסוחפת, שתכניס אתכן ואתכם לעולם המרתק של הבינה המלאכותית (AI).
                     </p>
                   </div>
                 </div>
               )}

               {/* Two Cards Section */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
                 {/* Blue Gradient Card */}
                 <motion.div
                   initial={{ opacity: 0, x: -50 }}
                   animate={{ 
                     opacity: 1, 
                     x: 0,
                     scale: showSecondScreen ? 0.98 : 1
                   }}
                   transition={{ duration: 0.6, delay: 0.2 }}
                   className="relative rounded-2xl p-6 text-white overflow-hidden"
                   style={{
                     background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)',
                     borderRadius: '18px'
                   }}
                 >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={showSecondScreen ? "pdf" : "gamma"}
                        src={showSecondScreen ? "/pdf.svg" : "/gamma.svg"} 
                        alt="AI icon" 
                        className="w-5 h-5"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>
                  </div>
                   
                   <div className="relative z-10 pt-12">
                     <AnimatePresence mode="wait">
                       {showSecondScreen ? (
                         <motion.p 
                           key="second-screen"
                           className="text-base leading-relaxed text-right"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.4 }}
                         >
                           פתחו תיקייה על שולחן העבודה שתשמש אתכם לשמירת חומרים ותוצרים
                         </motion.p>
                       ) : (
                         <motion.div
                           key="first-screen"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.4 }}
                         >
                           <h2 className="text-xl font-bold mb-3 text-right">
                             כולם מדברים AI
                           </h2>
                           <p className="text-base leading-relaxed text-right">
                             עולם הבינה המלאכותית משתנה במהירות, וזו ההזדמנות שלכם להתנסות, לחשוב אחרת, ולהבין איך אפשר לרתום את הכלים החדשים לטובת העבודה, הניהול והיצירתיות.
                             <br /><br />
                             מצפה לנו מסע של אתגרים, למידה חווייתית ותחרות ידידותית - ואולי גם הפתעה שווה במיוחד למי שיגיעו לפסגה.
                           </p>
                         </motion.div>
                       )}
                     </AnimatePresence>
                   </div>
                 </motion.div>

                 {/* Green Gradient Card */}
                 <motion.div
                   initial={{ opacity: 0, x: 50 }}
                   animate={{ 
                     opacity: 1, 
                     x: 0,
                     scale: showSecondScreen ? 0.98 : 1
                   }}
                   transition={{ duration: 0.6, delay: 0.4 }}
                   className="relative rounded-2xl p-6 text-white overflow-hidden"
                   style={{
                     background: 'linear-gradient(180deg, #49B78A 0%, #36AEAF 100%)',
                     borderRadius: '18px'
                   }}
                 >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={showSecondScreen ? "tip" : "hill"}
                        src={showSecondScreen ? "/tip.svg" : "/hill.svg"} 
                        alt="Tasks icon" 
                        className="w-5 h-5"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>
                  </div>
                   
                   <div className="relative z-10 pt-12">
                     <AnimatePresence mode="wait">
                       {showSecondScreen ? (
                         <motion.p 
                           key="second-screen"
                           className="text-base leading-relaxed text-right"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.4 }}
                         >
                           הרישום לכל ממשק עימו תעבדו הוא דרך חשבון ה Gmail שלכם (שם משתמש וסיסמא)
                         </motion.p>
                       ) : (
                         <motion.div
                           key="first-screen"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.4 }}
                         >
                           <h2 className="text-xl font-bold mb-3 text-right">
                             משימות ואתגרים לפניך!
                           </h2>
                           <p className="text-base leading-relaxed text-right">
                             התנסות חווייתית בכלי בינה מלאכותית פורצי דרך - כל משימה תזמן לכם הזדמנות להתנסות, לחקור ולגלות מה אפשר לעשות עם הכלים המתקדמים ביותר שיש לעולם ה-AI להציע.
                           </p>
                         </motion.div>
                       )}
                     </AnimatePresence>
                   </div>
                 </motion.div>
              </div>

              {/* Center Button Below Cards */}
              <div className="flex justify-center mt-10">
                <motion.button
                  onClick={handleNext}
                  className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 h-10 w-60"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={showSecondScreen ? "second" : "first"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {showSecondScreen ? 'שנצא לדרך?' : 'הכנות אחרונות ומתחילים'}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
        
        <SiteFooter />
      </div>
    </div>
  );
}
