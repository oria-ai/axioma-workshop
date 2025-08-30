import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import WelcomeBackground from "@/components/WelcomeBackground";
import AnimatedButton from "@/components/AnimatedButton";
import { motion } from "framer-motion";
import Header from "@/components/Header";

export default function MissionOverview() {
  const navigate = useNavigate();

  const handleStartTasks = () => {
    navigate('/task/1');
  };

  return (
    <WelcomeBackground
      backgroundColor="#e8f5ff"
      imageOpacity={0.3}
      imageBrightness={140}
    >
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
      
      <div className="container min-h-screen rtl relative p-0 m-0 max-w-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center flex-grow flex flex-col items-center justify-center p-4 pt-10"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mb-6"
          >
            <Header 
              title="מה מחכה לנו?"
              className="mb-8"
            />
            
            <div className="text-xl font-medium text-foreground mb-8 p-6 rounded-xl bg-gradient-to-r from-incubator-blue/20 to-incubator-purple/20 backdrop-blur-md shadow-lg border border-white/30">
              <h2 className="text-2xl font-bold mb-6 text-center">משימות קבוצתיות מאתגרות:</h2>
              <ul className="space-y-3 text-lg mb-8 max-w-3xl mx-auto text-right">
                <li className="flex items-start gap-2">
                  <span className="font-bold ml-2">1.</span>
                  <span>התנסות חווייתית בכלי AI פורצי דרך.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold ml-2">2.</span>
                  <span>שימוש בסוכני AI שיקפיצו אותנו קדימה ובעזרתם נציג פיתרון לאתגר משמעותי שישפר את איכות העבודה והשירות במערך.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold ml-2">3.</span>
                  <span>העברת מצגת עם התוצר הסופי לצוות השיפוט.</span>
                </li>
              </ul>

              <div className="text-xl mb-4 px-4 text-right">
                <p className="mb-4">הצוותים שישכנעו את צוות השיפוט שהפיתרון שלהם הוא היצירתי מדוייק והחדשני ביותר,</p>
                <p>יזכו ב-<span className="font-bold">5 דקות של תהילה</span> (במערך אנחנו על ספידים) וכמובן <span className="font-bold">בפרסים שווים לצוותים הזוכים!</span></p>
              </div>
            </div>

            <div className="p-4 mb-2">
              <h3 className="text-2xl font-bold mb-4">בצוות 3 תפקידים – חלקו את התפקידים ביניכם :</h3>
              <ul className="text-right space-y-3 text-lg">
              </ul>
            </div>
          </motion.div>
          {/* Three Cubes Section - Updated to match Challenge page card style */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-5xl mx-auto"
          >
            <motion.div
              className="glass-card border p-6 rtl bg-gradient-to-b from-incubator-purple/40 to-incubator-purple/20 border-incubator-purple/40 shadow-lg rounded-xl backdrop-blur-md"
            >
              <h3 className="text-xl font-bold mb-4">היד החזקה – ר"צ</h3>
              <p className="text-muted-foreground">
                תפקידך יהיה כתיבת התשובות של הצוות והובלת השיח עם הסוכנים.
              </p>
            </motion.div>

            <motion.div
              className="glass-card border p-6 rtl bg-gradient-to-b from-incubator-blue/40 to-incubator-blue/20 border-incubator-blue/40 shadow-lg rounded-xl backdrop-blur-md"
            >
              <h3 className="text-xl font-bold mb-4">המכים בסלע (ומוציאים מים)</h3>
              <p className="text-muted-foreground">
                אנחנו פה בשביל החוויה, אבל בכל זאת צריך לראות איך עושים שימוש בכלים בעבודה היומיומית שלנו.
                תפקידך יהיה לרכז את ההמלצות ליישומים האפשריים לכלים בעבודה היומיומית.
              </p>
            </motion.div>

            <motion.div
              className="glass-card border p-6 rtl bg-gradient-to-b from-incubator-orange/40 to-incubator-orange/20 border-incubator-orange/40 shadow-lg rounded-xl backdrop-blur-md"
            >
              <h3 className="text-xl font-bold mb-4">10 המכות</h3>
              <p className="text-muted-foreground">
                בכל צוות יש את זה שיגיד שזה לא עובד, זה לא זה, זה לא מדוייק...אבל הבחינה וההסתכלות הביקורתית על ביצועי הAI חשובה!
                איפה הAI עדיין לא נותן מענה מלא, איפה דרושים שיפורים וכו'.
                תפקידך יהיה ריכוז המקומות בהם קיבלתם מענה חלקי מכלי ה-AI.
              </p>
            </motion.div>
          </motion.div>

          {/* Divided Section with Two Challenges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row gap-12 justify-center mb-8 max-w-5xl mx-auto"
          >
            {/* Left Section - 10Bot Challenge */}
            <div className="flex-1 flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-4 text-center">המכים בסלע</h2>
              <div className="relative w-56 h-56 mb-4">
                <img 
                  src="/make.png" 
                  alt="אתגר פרעה" 
                  className="w-full h-full object-contain rounded-xl shadow-md"
                />
              </div>
              <div className="w-64 md:w-80">
                <p className="text-center text-muted-foreground">סרקו את ה-QR והעלו פידבקים - <br />כיצד ניתן ליישם את כלי ה-AI בעבודה?</p>
              </div>
            </div>
            
                      
            {/* Right Section - Make Challenge */}
            <div className="flex-1 flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-4 text-center">10 המכות</h2>
              <div className="relative w-56 h-56 mb-4">
                <img 
                  src="/10.png" 
                  alt="אתגר ה-Make" 
                  className="w-full h-full object-contain rounded-xl shadow-md"
                />
              </div>
              <div className="w-64 md:w-80">
                <p className="text-center text-muted-foreground">סרקו את ה-QR<br /> והעבירו ביקורת על ביצועי ה-AI</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center mb-8"
          >
            <AnimatedButton
              size="lg"
              onClick={handleStartTasks}
              style={{ 
                background: "linear-gradient(45deg, #4285F4, #9266CC)",
                border: "none"
              }}
              icon={<ArrowLeft size={24} />}
              iconPosition="right"
              variant="primary"
              className="text-xl px-12 py-5"
            >
              יצאנו לדרך
            </AnimatedButton>
          </motion.div>
        </motion.div>
      </div>
    </WelcomeBackground>
  );
}
