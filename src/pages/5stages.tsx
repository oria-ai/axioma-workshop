import { useState, useRef } from "react";
import { Lightbulb, Zap, Rocket, ChevronsUp, ArrowLeft, ArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import SiteFooter from "@/components/SiteFooter";
import { useIsMobile } from "@/hooks/use-mobile";


const challenges = [
  {
    title: "קדימה במלוא העוצמה",
    subtitle: "שדרוג שירותים לתושבים",
    icon: <img src="/fast.svg" alt="fast" className="w-5 h-7" />,
    gradient: { from: "#5857E1", to: "#3E74D4" }
  },
  {
    title: "פרודוקטיביות 2.0",
    subtitle: "שיפור תהליכים פנים - ארגוניים",
    icon: <img src="/up.svg" alt="up" className="w-5 h-5" />,
    gradient: { from: "#49B78A", to: "#36AEAF" }
  },
  {
    title: "develop the delivery",
    subtitle: "פיתוח פתרונות ויישום חכם",
    icon: <img src="/rocket.svg" alt="rocket" className="w-6 h-6" />,
    gradient: { from: "#D3D82F", to: "#90C042" }
  },
  {
    title: "אתגר פתוח",
    subtitle: "זיהוי אתגר מערכתי",
    icon: <img src="/tip.svg" alt="tip" className="w-6 h-6" />,
    gradient: { from: "#27A9E1", to: "#2191C2" }
  }
];


const botCards = [
  { 
    id: 1, 
    name: "המומחית לניתוח הבעיה", 
    subtitle: "אני מומחית לאפיון וזיהוי בעיות שורש ארגוניות. אני כאן כדי לעזור לכם לזהות ולזקק את האתגר שאתם רוצים לטפל בו ולהגיע לשורש של הבעיה"
  },
  { 
    id: 2, 
    name: "המומחה לפריצת גבולות", 
    subtitle: "אין מכשול שאני לא יכול לעקוף, אין בעיה שאין לה פתרון. אני מסתגל לכל מצב, חושב אחרת, ומוצא דרכים חכמות וישימות גם כשנראה שאין דרך."
  },
  { 
    id: 3, 
    name: "המומחה לניסויים וקסמים", 
    subtitle: "אומנם אני נראה תמים, אבל כשזה מגיע לפיילוט המשנה משתנה. אני בונה גרסה ראשונית לבחינת הפתרונות, בודק, משפר, ומתקדם צעד אחר צעד עד שייצאו מים מן הסלע."
  },
  { 
    id: 4, 
    name: "המומחית לסיפורים קצרים", 
    subtitle: "אני לא שואלת הרבה, אבל מספרת סיפורים מעולה, אני כאן לבנות סטוריטלינג שיהפוך את הרעיון שלכם למסע שמשאיר חותם ורתם כל שותף וממשק בדרך."
  },
  { 
    id: 5, 
    name: "השופטת", 
    subtitle: "אני כאן כדי לשפוט את התוצר שלכם, ולבדוק האם הוא אכן פותר את הבעיה, והאם הוא מוצג בצורה ברורה."
  }
];

export default function OldWorkshop() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [showGammaDialog, setShowGammaDialog] = useState(false);
  const [showDesignThinkingDialog, setShowDesignThinkingDialog] = useState(false);
  
  // Refs for each section
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  
  // Scroll to section function
  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      const headerOffset = 50; // Smaller offset = scroll more
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  
  // Bot image placeholders mapped by ID
  const botIcons: Record<number, string> = {
    1: "/m1.png",    // ניתוח הבעיה
    2: "/m2.png",     // פריצת גבולות
    3: "/m3.png",      // תם
    4: "/m4.png",    // סיפורים קצרים
    5: "/m5.png"     // אליהו הנביא
  };

  return (
    <div className="min-h-screen relative bg-cover bg-center" dir="rtl" style={{ backgroundImage: "url('/bg2.png')" }}>
      {/* Header with responsive logos */}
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
            המסע שלכם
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
      
      <div className="container min-h-screen rtl relative p-0 m-0 max-w-none z-10 py-8">
        {/* Section 1: Find the Challenge */}
        <div ref={section1Ref} className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-4 text-[#555AE0]">
              מצאו את האתגר
            </h2>
            <p className="text-xl text-black">
              בשלב הראשון, תמצאו 4 אתגרים שפוגשים את כולנו, מתוכם תבחרו בהמשך רק אחד
            </p>
          </div>
          
          {/* Challenges - All in one row */}
          <div className="flex justify-center gap-4 flex-wrap max-w-6xl mx-auto mb-12">
            {challenges.map((challenge, index) => (
              <div key={index}>
                <div 
                  className="border p-4 rtl shadow-lg rounded-2xl flex flex-col items-center justify-center text-center w-[250px] text-white"
                  style={{
                    background: `linear-gradient(180deg, ${challenge.gradient.from} 0%, ${challenge.gradient.to} 100%)`,
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 mb-2">
                      {challenge.icon}
                  </div>
                  {/* Title */}
                  <h3 className="text-base font-bold mb-1">{challenge.title}</h3>
                  {/* Subtitle */}
                  <p className="text-xs">{challenge.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Longer Minimal Arrow */}
          <div className="flex justify-center mb-12">
            <div 
              className="flex flex-col items-center cursor-pointer hover:opacity-70 transition-opacity"
              onClick={() => scrollToSection(section2Ref)}
            >
              <div className="w-[2px] h-20 bg-black"></div>
              <ArrowDown className="w-6 h-6 text-black -mt-2" strokeWidth={1.5} />
            </div>
          </div>
        </div>
        
        {/* Section 2: AI Bots */}
        <div ref={section2Ref} className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-4 text-[#555AE0]">
              נעים מאוד! סוכני AI
            </h2>
            <p className="text-xl text-black">
              לרשותכם נבחרת של סוכני AI שתעזור לכם בתהליך של{' '}
              <span
                className="font-bold cursor-pointer hover:opacity-80 transition-opacity text-[#555AE0]"
                onClick={() => setShowDesignThinkingDialog(true)}
              >
                Design Thinking
              </span>
            </p>
          </div>
          
          {/* Bot Cards - First 4 in a row */}
          <div className="flex justify-center gap-6 flex-wrap max-w-6xl mx-auto mb-8">
            {botCards.slice(0, 4).map((bot) => (
              <div key={bot.id} className="w-[240px]">
                <div className="relative bg-white shadow-lg overflow-hidden h-full min-h-[380px] flex flex-col">
                  {/* Number badge - top right corner, square with bottom-left radius */}
                  <div 
                    className="absolute top-0 right-0 w-6 h-6 flex items-center justify-center font-bold text-sm z-10 bg-white"
                    style={{ 
                      color: '#3EB29F',
                      borderBottomLeftRadius: '7px'
                    }}
                  >
                    {bot.id}
                  </div>
                  
                  {/* Bot Image - Full width top part */}
                  <div className="w-full h-52 relative overflow-hidden bg-gray-50 flex items-center justify-center">
                    <img 
                      src={botIcons[bot.id]} 
                      alt={bot.name}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                  {/* Gradient line with bot name */}
                  <div 
                    className="py-3 px-4 text-center text-white font-bold text-sm"
                    style={{
                      background: 'linear-gradient(90deg, #49B78A 0%, #3EB29F 100%)'
                    }}
                  >
                    {bot.name}
                  </div>
                  
                  {/* Bot description */}
                  <div className="p-4 flex-1">
                    <p className="text-sm text-gray-700 leading-relaxed text-center">
                      {bot.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Longer Minimal Arrow */}
          <div className="flex justify-center mb-12">
            <div 
              className="flex flex-col items-center cursor-pointer hover:opacity-70 transition-opacity"
              onClick={() => scrollToSection(section3Ref)}
            >
              <div className="w-[2px] h-20 bg-black"></div>
              <ArrowDown className="w-6 h-6 text-black -mt-2" strokeWidth={1.5} />
            </div>
          </div>
        </div>
        
        {/* Section 3: Great Work */}
        <div ref={section3Ref} className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-4 text-[#555AE0]">
              עבודה טובה חברים!
            </h2>
            <div className="text-xl text-black space-y-2">
              <p className="font-bold">
                אם סיימתם זה הזמן להפוך את הפיתרון שלכם למצגת.
              </p>
              <p className="font-bold">
                תוכלו להיעזר ב-{' '}
                <span
                  className="cursor-pointer hover:opacity-80 transition-opacity text-[#555AE0]"
                  onClick={() => setShowGammaDialog(true)}
                >
                  GAMMA
                </span>
                {' '}לבנות אותה בקלות.
              </p>
              <p>
                כשתסיימו, שלחו את המצגת לשיפוט להכרזת המנצחים!
              </p>
            </div>
          </div>
        </div>
        
        {/* Section 4: Judge and Timer */}
        <div ref={section4Ref} className="mb-8">
          <div className="flex justify-center items-center gap-8 flex-wrap mb-12">
            {/* Judge Card - 5th Bot */}
            <div className="w-[240px]">
              <div className="relative bg-white shadow-lg overflow-hidden h-full min-h-[380px] flex flex-col">
                {/* No number badge for 5th bot */}
                
                {/* Bot Image - Full width top part */}
                <div className="w-full h-52 relative overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img 
                    src={botIcons[5]} 
                    alt={botCards[4].name}
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                {/* Gradient line with bot name */}
                <div 
                  className="py-3 px-4 text-center text-white font-bold text-sm"
                  style={{
                    background: 'linear-gradient(90deg, #49B78A 0%, #3EB29F 100%)'
                  }}
                >
                  {botCards[4].name}
                </div>
                
                {/* Bot description */}
                <div className="p-4 flex-1">
                  <p className="text-sm text-gray-700 leading-relaxed text-center">
                    {botCards[4].subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Timer Info */}
            <div className="flex flex-col items-center justify-center max-w-md">
              <div className="mb-4 w-24 h-24 rounded-full flex items-center justify-center" style={{ backgroundColor: '#47B68C' }}>
                <img 
                  src="/clock_icon.png" 
                  alt="Clock" 
                  className="w-14 h-14"
                />
              </div>
              <p className="text-xl text-black text-center">
            ברשותכם 30 דקות לעבודה עם הסוכנים ו-15 דקות לעבודה על המצגת המסכמת
            </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Button 
              size="lg" 
                className="mx-auto px-10 py-8 rtl text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all bg-[linear-gradient(45deg,#4285F4,#9266CC)] border-none"
                onClick={() => navigate("/challenge")}
              >
              להתחיל את המסע
              <ArrowLeft className="mr-3 w-8 h-8" />
            </Button>
          </div>
        </div>
      </div>

      <SiteFooter />

      {/* Design Thinking Dialog */}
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
              <ul className="list-none pr-6 space-y-3 mb-2">
                <li>1. בעזרת המומחית לניתוח הבעיה - דיוק האתגר - מציאת מקרה ספציפי שנרצה להתמקד בו.</li>
                <li>2. בעזרת המומחה לפריצת גבולות - מציאת פתרון חדשני, יצירתי וישים.</li>
                <li>3. MVP - בעזרת המומחה לניסויים וקסמים - בניית מוצר ראשוני לפיילוט של הפתרון.</li>
                <li>4. בעזרת המומחית לסיפורים קצרים - כתיבת פיץ', איך לספר "ולמכור" את סיפור הפתרון.</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Gamma Dialog */}
      <Dialog open={showGammaDialog} onOpenChange={setShowGammaDialog}>
        <DialogContent className="w-auto max-w-2xl h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <div className="flex flex-col items-center w-full">
            <DialogTitle className="text-3xl font-bold my-4 text-center bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
              GAMMA
            </DialogTitle>
            <div className="glass-card p-6 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl w-full">
              <p className="text-xl leading-relaxed text-right">
                GAMMA הוא כלי AI ליצירת מצגות ומסמכים ויזואליים בצורה אינטואיטיבית, עם עיצוב אוטומטי וללא צורך בעריכת שקפים ידנית
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
