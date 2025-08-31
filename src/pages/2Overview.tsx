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
              מה מחכה לנו?
            </h1>
            
            <div className="text-xl font-medium text-foreground mb-12 max-w-3xl mx-auto p-6 rounded-xl bg-gradient-to-r from-incubator-blue/20 to-incubator-purple/20 backdrop-blur-md shadow-lg border border-white/30 mt-12">
              <h2 className="text-2xl font-bold mb-6 text-center">משימות מאתגרות לפניכם:</h2>
              <div className="text-xl mb-4 px-4 text-right">
                <p className="mb-4"><span className="font-bold">התנסות חווייתית בכלי בינה מלאכותית פורצי דרך</span> – כל משימה תזמן לכם הזדמנות להתנסות, לחקור ולגלות מה אפשר לעשות עם הכלים המתקדמים ביותר שיש לעולם ה-AI להציע.</p>
              </div>
            </div>

            <div className="flex justify-center">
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
            </div>
          </div>
        </motion.div>
      </div>
    </WelcomeBackground>
  );
}
