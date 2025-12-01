import { useNavigate } from "react-router-dom";
import SiteFooter from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";
import TwoCardsLayout from "@/components/welcome/TwoCardsLayout";

export default function WelcomeOverview() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const handleNext = () => {
    navigate('/setup');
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
              headerText="ברוכות וברוכים הבאים, בעוד רגע נצלול לפעילות אינטראקטיבית וסוחפת, שתכניס אתכן ואתכם לעולם המרתק של הבינה המלאכותית (AI)."
              card1={{
                icon: "/gamma.svg",
                iconAlt: "AI icon",
                title: "כולם מדברים AI",
                content: (
                  <>
                    עולם הבינה המלאכותית משתנה במהירות, וזו ההזדמנות שלכם להתנסות, לחשוב אחרת, ולהבין איך אפשר לרתום את הכלים החדשים לטובת העבודה, הניהול והיצירתיות.
                    <br /><br />
                    מצפה לנו מסע של אתגרים, למידה חווייתית ותחרות ידידותית - ואולי גם הפתעה שווה במיוחד למי שיגיעו לפסגה.
                  </>
                )
              }}
              card2={{
                icon: "/hill.svg",
                iconAlt: "Tasks icon",
                title: "משימות ואתגרים לפניך!",
                content: "התנסות חווייתית בכלי בינה מלאכותית פורצי דרך - כל משימה תזמן לכם הזדמנות להתנסות, לחקור ולגלות מה אפשר לעשות עם הכלים המתקדמים ביותר שיש לעולם ה-AI להציע."
              }}
              buttonText="הכנות אחרונות ומתחילים"
              onButtonClick={handleNext}
            />
          </div>
        </div>
        
        <SiteFooter />
      </div>
    </div>
  );
}
