import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import WelcomeBackground from "@/components/WelcomeBackground";
import AnimatedButton from "@/components/AnimatedButton";
import { motion } from "framer-motion";
import Header from "@/components/Header";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <WelcomeBackground>
      <div className="container min-h-screen flex flex-col p-4 rtl">
        {/* Logos header */}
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center flex-grow flex flex-col items-center justify-center"
        >
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
              המשחק מתחיל עכשיו! 🎉
            </h1>
          </div>
          
          <div className="text-xl font-medium text-foreground mb-12 max-w-3xl mx-auto space-y-4">
            <p>ברוכות וברוכים הבאים!</p>
            <p>עוד רגע נצלול לתחרות שבה יצירתיות ומהירות הן הדרך לפסגה</p>
            <p>בעוד רגע נצלול לפעילות אינטראקטיבית וסוחפת, שתכניס אתכן ואתכם לעולם המרתק של <b>הבינה המלאכותית (AI).</b></p>
            <p>העולם הזה משתנה במהירות – וזו ההזדמנות שלכם להתנסות, לחשוב אחרת, ולהבין איך אפשר לרתום את הכלים החדשים לטובת העבודה, הניהול והיצירתיות.</p>
            <p>מצפה לנו מסע של אתגרים, למידה חווייתית ותחרות ידידותית – ואולי גם הפתעה שווה במיוחד למי שיגיעו לפסגה  🏆</p>
          </div>
          
          <div className="flex justify-center">
            <AnimatedButton
              size="lg"
              onClick={() => navigate("/mission-overview")}
              style={{ 
                background: "linear-gradient(45deg, #4285F4, #9266CC)",
                border: "none"
              }}
              icon={<ArrowLeft size={24} />}
              iconPosition="right"
            >
              בואו נתחיל
            </AnimatedButton>
          </div>
        </motion.div>
      </div>
    </WelcomeBackground>
  );
}
