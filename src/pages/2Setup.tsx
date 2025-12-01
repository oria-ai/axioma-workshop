import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import SiteFooter from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";
import TwoCardsLayout from "@/components/welcome/TwoCardsLayout";

export default function Setup() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const handleNext = () => {
    navigate('/task/0');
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
            <TwoCardsLayout
              card1={{
                icon: "/pdf.svg",
                iconAlt: "PDF icon",
                content: "פתחו תיקייה על שולחן העבודה שתשמש אתכם לשמירת חומרים ותוצרים"
              }}
              card2={{
                icon: "/tip.svg",
                iconAlt: "Tip icon",
                content: "הרישום לכל ממשק עימו תעבדו הוא דרך חשבון ה Gmail שלכם (שם משתמש וסיסמא)"
              }}
              buttonText="שנצא לדרך?"
              onButtonClick={handleNext}
            />
          </div>
        </div>
        
        <SiteFooter />
      </div>
    </div>
  );
}

