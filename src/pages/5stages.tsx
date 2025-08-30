import { useState, useRef } from "react";
import BlobBackground from "@/components/BlobBackground";
import { Lightbulb, Cloud, Zap, Rocket, Server, ChevronsUp, ChevronDown, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BotCard from "@/components/workshop/BotCard";
import { MessagesSquare, ClipboardList, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import TipsSection from "@/components/workshop/TipsSection";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import ProcessTimeline from "@/components/ProcessTimeline";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

// Static BotCard component without motion effects
const StaticBotCard = ({
  name,
  icon,
  subtitle,
  isActive = false,
  className,
  botId,
  onClick
}: {
  name: string | ReactNode;
  icon: ReactNode;
  subtitle?: string;
  isActive?: boolean;
  className?: string;
  botId?: number;
  onClick?: () => void;
}) => {
  // Bot image placeholders mapped by ID
  const botIcons: Record<number, string> = {
    1: "/smart.webp",    // חכמה
    2: "/evil.webp",     // רשע
    3: "/tam.webp",      // תם
    4: "/noask.webp",    // שאינה יודעת לשאול
    5: "/moshe.webp"     // אליהו הנביא
  };

  return (
    <div className="relative flex items-center">
      <div
        className={cn(
          "glass-card p-4 flex flex-col items-center justify-center rounded-xl border border-muted/30 bg-white/50 backdrop-blur-sm w-[220px] h-[290px] relative shadow-md",
          isActive && "ring-2 ring-primary",
          onClick && "cursor-pointer",
          className
        )}
        onClick={onClick}
      >
        {/* ID Number in top right corner */}
        {botId && botId !== 5 && (
          <div className="absolute top-0 right-0 w-7 h-7 flex items-center justify-center rounded-tr-xl rounded-bl-xl bg-primary text-white font-bold text-sm z-10">
            {botId}
          </div>
        )}
        
        {/* Bot name appears first (above image) */}
        <h3 className="text-xl text-center font-bold mb-4">{name}</h3>
        
        {/* Bot image */}
        <div className="w-20 h-20 rounded-lg overflow-hidden mb-4">
          <img 
            src={botId ? botIcons[botId] : "/placeholder.svg"} 
            alt={typeof name === 'string' ? `${name} icon` : "Bot icon"}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Subtitle */}
        {subtitle && (
          <p className="text-xs leading-relaxed text-center font-bold text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

// Add SealQuestionIcon component
const SealQuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="m23.158,9.879h0l-2.158-2.158v-1.721c0-1.654-1.346-3-3-3h-1.721l-2.157-2.157c-1.134-1.133-3.11-1.133-4.243,0l-2.158,2.157h-1.721c-1.654,0-3,1.346-3,3v1.721l-2.158,2.158c-1.168,1.17-1.168,3.072,0,4.242l2.158,2.158v1.721c0,1.654,1.346,3,3,3h1.721l2.157,2.157c.567.566,1.32.879,2.122.879s1.555-.312,2.121-.879l2.158-2.157h1.721c1.654,0,3-1.346,3-3v-1.721l2.158-2.158c1.168-1.17,1.168-3.072,0-4.242Zm-1.415,2.828l-2.451,2.451c-.188.188-.293.441-.293.707v2.135c0,.552-.449,1-1,1h-2.135c-.265,0-.52.105-.707.293l-2.451,2.45c-.377.379-1.036.379-1.414,0l-2.451-2.45c-.188-.188-.442-.293-.707-.293h-2.135c-.551,0-1-.448-1-1v-2.135c0-.266-.105-.52-.293-.707l-2.45-2.451c-.39-.39-.39-1.024,0-1.414l2.451-2.451c.188-.188.293-.441.293-.707v-2.135c0-.552.449-1,1-1h2.135c.265,0,.52-.105.707-.293l2.451-2.45c.377-.379,1.036-.379,1.414,0l2.451,2.45c.188.188.442.293.707.293h2.135c.551,0,1,.448,1,1v2.135c0,.266.105.52.293.707l2.45,2.451c.39.39.39,1.024,0,1.414Zm-6.791-3.242c.223,1.272-.382,2.543-1.506,3.164-.188.103-.447.563-.447.876v.495c0,.553-.448,1-1,1s-1-.447-1-1v-.495c0-1.033.637-2.163,1.481-2.628.29-.159.595-.535.502-1.066-.069-.392-.402-.725-.793-.793-.306-.057-.602.021-.832.216-.228.19-.358.47-.358.767,0,.553-.448,1-1,1s-1-.447-1-1c0-.889.391-1.727,1.072-2.299.68-.572,1.578-.814,2.463-.653,1.209.211,2.204,1.205,2.417,2.417Zm-1.453,8.035c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Z"/>
  </svg>
);

const challenges = [
  {
    title: "FAST FORWARD",
    description: "איך ניתן לשדרג את השירותים שאנחנו מספקים למשרדים הממשלתיים באמצעות טכנולוגיות מתקדמות כדי לעמוד בקצב השינוי המהיר?",
    detailedDescription: "העולם הדיגיטלי מתקדם בקצב חסר תקדים, עם טכנולוגיות חדשות שמעצבות מחדש את האופן שבו ארגונים עובדים. כמערך הדיגיטל הלאומי, אנחנו כבר מספקים למשרדים הממשלתיים שירותים דיגיטליים מתקדמים, אבל איך נוכל לנצל כלים חדשניים כדי להפוך את השירות שלנו למהיר, חכם ויעיל עוד יותר? האתגר הוא לא רק לשפר את מה שכבר קיים, אלא לחשוב מחדש על הדרך שבה אנחנו מפתחים, מציעים ומטמיעים שירותים, כך שהם יהיו מותאמים למציאות המשתנה, יאפשרו עבודה חלקה יותר, יפחיתו חסמים, וישפרו את הפרודוקטיביות והשירות למשרדים עצמם.",
    icon: <Zap size={24} />,
    color: "purple"
  },
  {
    title: "develop the Delivery",
    description: "איך ניתן לשפר את תהליכי הפיתוח בעזרת טכנולוגיות מתקדמות, ולהפוך אותם לחכמים ומהירים יותר ולזרז את  ה delivery   ומבלי לפגוע באיכות",
    detailedDescription: "בעולם שבו קצב הפיתוח והחדשנות רק הולך וגובר, השיטות המסורתיות לפיתוח ושחרור מוצרים דיגיטליים כבר לא מספיקות. כמערך הדיגיטל הלאומי, אנחנו מחויבים לספק למשרדים הממשלתיים כלים שמאפשרים להם לפתח, לשדרג ולשחרר שירותים דיגיטליים במהירות ובאיכות גבוהה. האתגר הוא לא רק להאיץ את תהליכי ה-Delivery, אלא גם לייעל אותם באמצעות חדשנות, אוטומציה, שיטות עבודה מתקדמות וכלים מודרניים שיבטיחו עמידה בדרישות, שיפור ביצועים וחוויית משתמש טובה יותר.",
    icon: <Rocket size={24} />,
    color: "orange"
  },
  {
    title: "ענן בלי סערות",
    description: "איך ניתן לנצל חדשנות למעבר לענן בצורה אופטימלית, תוך צמצום סיכונים ושמירה על יציבות השירותים הממשלתיים?",
    detailedDescription: "המעבר לענן הוא אחד המהלכים המשמעותיים ביותר במגזר הציבורי, עם פוטנציאל אדיר לייעול תהליכים, שיפור ביצועים וחיסכון בעלויות. אך לצד היתרונות, מדובר במהלך מורכב שדורש תכנון קפדני, אינטגרציה חלקה והתאמות טכנולוגיות כדי להבטיח מעבר ללא כשלים או אובדן מידע. האתגר הוא לפתח ולספק פתונות שמאפשרים למשרדים הממשלתיים לבצע מיגרצי לענן בצורה חכמה, מבוקרת ומאובטחת, תוך שמירה על המשכיות תפקודית ומינימום הפרעה למשתמשים.",
    icon: <Server size={24} />,
    color: "blue"
  },
  {
    title: "פרודוקטיביות 2.0",
    description: "איך ניתן לרתום כלים דיגיטליים וחדשנות כדי להפחית עומס אדמיניסטרטיבי ולשפר את זרימת העבודה בארגונים ממשלתיים?",
    detailedDescription: "עבודת המשרדים הממשלתיים רצופה במשימות אדמיניסטרטיות מורכבות, שדורשות זמן ומשאבים רבים. העולם העסקי מתקדם לעבר אוטומציה, עבודה חכמה וכלים מבוססי דאטה, וזה בדיוק הזמן לוודא שגם השירותים שאנחנו מספקים יהיו בחזית החדשנות. האתגר הוא לשלב טכנולוגיות מתקדמות, להפחית תהליכים ידניים ולייעל את העבודה, כך שהעובדים יוכלו להתמקד במשימות החשובות באמת – במקום להתעסק בניירת, אישורים ומעקב ידני.",
    icon: <ChevronsUp size={24} />,
    color: "teal"
  }
];

const botCards = [
  { 
    id: 1, 
    name: <>חכמה<br />מה הבעיה?</>, 
    icon: <div className="w-[60px] h-[60px] flex items-center justify-center"><MessagesSquare size={24} /></div>,
    subtitle: "אני מומחית לאפיון וזיהוי בעיות שורש ארגוניות. אני כאן כדי לעזור לכם לזהות ולזקק את האתגר שאתם רוצים לטפל בו ולהגיע לשורש של הבעיה"
  },
  { 
    id: 2, 
    name: <>רשע<br />מה הפתרון?</>, 
    icon: <div className="w-[60px] h-[60px] flex items-center justify-center"><Lightbulb size={24} /></div>,
    subtitle: "אין מכשול שאני לא יכול לעקוף, אין בעיה שאין לה פתרון. אני מסתגל לכל מצב, חושב אחרת, ומוצא דרכים חכמות גם כשנראה שאין דרך."
  },
  { 
    id: 3, 
    name: <>תם<br />מה הפיילוט?</>, 
    icon: <div className="w-[60px] h-[60px] flex items-center justify-center"><ClipboardList size={24} /></div>,
    subtitle: "אומנם אני נראה תמים, אבל כשזה מגיע לפיילוט המשנה משתנה. אני בונה גרסה ראשונית לבחינת הפתרונות, בודק, משפר, ומתקדם צעד אחר צעד עד שייצאו מים מן הסלע."
  },
  { 
    id: 4, 
    name: <>שאינה יודעת<br />לשאול - מה הסיפור?</>, 
    icon: <div className="w-[60px] h-[60px] flex items-center justify-center"><FileCheck size={24} /></div>,
    subtitle: "אני לא שואלת הרבה, אבל מספרת סיפורים מעולה, אני כאן לבנות סטוריטלינג שיהפוך את הרעיון שלכם למסע שמשאיר חותם."
  }
];

const mosheBot = { 
  id: 5, 
  name: "אליהו הנביא", 
  icon: <div className="w-[60px] h-[60px] bg-gray-300 flex items-center justify-center text-xs text-gray-600">moshe.webp</div>,
  subtitle: "אני רואה מעבר לזמן, שופט את התוצרים בעין חדה ומנבא את עתידם. אני בוחן, יורד לדקויות, ורק מה שיעמוד במבחן האמת יוכל להוביל לארץ המובטחת."
};

export default function OldWorkshop() {
  const navigate = useNavigate();
  const [showTipsDialog, setShowTipsDialog] = useState(false);
  const [showDesignThinkingDialog, setShowDesignThinkingDialog] = useState(false);
  const [showGammaDialog, setShowGammaDialog] = useState(false);
  const [lastClickedBotId, setLastClickedBotId] = useState<number | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  const handleContinue = () => {
    localStorage.setItem("tipsIconVisible", "true");
    setShowTipsDialog(false);
    navigate("/challenge");
  };

  const handleBotClick = (botId: number) => {
    setLastClickedBotId(botId);
    setShowDesignThinkingDialog(true);
  };

  const gradientTextClass = "bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text font-bold";
  const clickableGradientClass = "bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text font-bold cursor-pointer hover:opacity-80 transition-opacity";

  // Use the same gradient for all bots
  const botGradientClasses = {
    1: gradientTextClass,
    2: gradientTextClass,
    3: gradientTextClass,
    4: gradientTextClass,
  };

  return (
    <BlobBackground>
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
        {/* Header */}
        <div className="mb-8 text-center pt-5">
        <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
            הסבר על שלבי המסע
          </h1>
        </div>
        
        {/* Section 1: Number 1 */}
        <div className="mb-4 flex justify-center">
          <div className="w-10 h-10 rounded-full bg-incubator-purple text-white flex items-center justify-center z-10">
            1
          </div>
        </div>
        
        {/* Section 1: Challenges */}
        <div className="relative mb-[40px]">
          <div className="text-center mb-10">
            <p className="text-2xl font-bold">
              תמצאו 4 אתגרים שפוגשים את כולנו, מתוכם <span className={gradientTextClass}>תבחרו אחד</span> (בהמשך)
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-4 max-w-4xl mx-auto relative">
            {challenges.map((challenge, index) => (
              <div key={index} className="mb-3">
                <div className={`glass-card border p-4 rtl bg-gradient-to-b shadow-lg rounded-xl h-[90px] flex items-center justify-center w-[250px] mx-auto
                  ${challenge.color === 'blue' ? 'from-incubator-blue/20 to-incubator-blue/5 border-incubator-blue/30' : ''}
                  ${challenge.color === 'purple' ? 'from-incubator-purple/20 to-incubator-purple/5 border-incubator-purple/30' : ''}
                  ${challenge.color === 'orange' ? 'from-incubator-orange/20 to-incubator-orange/5 border-incubator-orange/30' : ''}
                  ${challenge.color === 'teal' ? 'from-incubator-teal/20 to-incubator-teal/5 border-incubator-teal/30' : ''}
                `}>
                  <div className="flex items-center justify-center gap-3 text-center">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                      ${challenge.color === 'blue' ? 'bg-incubator-blue text-white' : ''}
                      ${challenge.color === 'purple' ? 'bg-incubator-purple text-white' : ''}
                      ${challenge.color === 'orange' ? 'bg-incubator-orange text-white' : ''}
                      ${challenge.color === 'teal' ? 'bg-incubator-teal text-white' : ''}
                    `}>
                      {challenge.icon}
                    </div>
                    <h3 className="text-lg font-bold">{challenge.title}</h3>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Arrow from challenges to number 2 */}
            <div className="hidden lg:flex flex-col items-center absolute left-1/2 -translate-x-1/2" style={{ top: '0', height: "calc(100% + 10px)", zIndex: 0 }}>
              <div className="h-full w-2 bg-incubator-blue/70 blur-[1px]"></div>
              <div className="absolute bottom-0 w-0 h-0 border-solid border-l-[12px] border-r-[12px] border-t-[20px] border-b-0 border-l-transparent border-r-transparent border-t-incubator-blue/70 blur-[1px]" style={{ transform: "translateY(20px)" }}></div>
            </div>
          </div>
        </div>
        
        {/* Section 2: Number 2 */}
        <div className="mb-4 flex justify-center">
          <div className="w-10 h-10 rounded-full bg-incubator-blue text-white flex items-center justify-center z-10">
            2
          </div>
        </div>
        
        {/* Section 2: Bots */}
        <div className="relative mb-[40px]">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold">
              תפגשו נבחרת של סוכני AI  שתעזור לכם  
              <span className={clickableGradientClass} onClick={() => setShowDesignThinkingDialog(true)}> בתהליך של Design Thinking</span> 
              <span 
                className="inline-flex items-center align-middle mx-1 bg-primary/10 rounded-full p-1 border border-primary/30 cursor-pointer hover:bg-primary/20 transition-colors" 
                style={{ transform: "translateY(-1px)" }}
                onClick={() => setShowDesignThinkingDialog(true)}
              >
                <SealQuestionIcon />
              </span>
            </h3>
          </div>
          
          <div className="flex justify-center gap-16 flex-wrap relative">
            {botCards.map((bot, index) => (
              <div key={bot.id} className="mb-4">
                <BotCard
                  name={bot.name}
                  icon={bot.icon}
                  subtitle={bot.subtitle}
                  delay={0}
                  botId={bot.id}
                  onClick={() => handleBotClick(bot.id)}
                />
              </div>
            ))}
            
            {/* Arrow from bots to number 3 */}
            <div className="hidden lg:flex flex-col items-center absolute left-1/2 -translate-x-1/2" style={{ top: '0', height: "calc(100% + 10px)", zIndex: 0 }}>
              <div className="h-full w-2 bg-incubator-blue/70 blur-[1px]"></div>
              <div className="absolute bottom-0 w-0 h-0 border-solid border-l-[12px] border-r-[12px] border-t-[20px] border-b-0 border-l-transparent border-r-transparent border-t-incubator-blue/70 blur-[1px]" style={{ transform: "translateY(20px)" }}></div>
            </div>
          </div>
        </div>
        
        {/* Section 3: Number 3 */}
        <div className="mb-4 flex justify-center">
          <div className="w-10 h-10 rounded-full bg-incubator-teal text-white flex items-center justify-center z-10">
            3
          </div>
        </div>

        {/* Section 3: Presentation and Moshe */}
        <div className="relative mb-8">
          <div className="text-center mb-10">
          <h3 className="text-2xl font-bold">
                  כשתסיימו, תהפכו את הפתרון למצגת 
              <span className={clickableGradientClass} onClick={() => setShowGammaDialog(true)}> בעזרת GAMMA</span> 
              <span 
                className="inline-flex items-center align-middle mx-1 bg-primary/10 rounded-full p-1 border border-primary/30 cursor-pointer hover:bg-primary/20 transition-colors" 
                style={{ transform: "translateY(-1px)" }}
                onClick={() => setShowGammaDialog(true)}
              >
                <SealQuestionIcon />
              </span>
              <br></br> אותה תשלחו לאליהו הנביא - השופט שיכריז על המנצחים
            </h3>
          </div>
          
          <div className="flex justify-center mb-12">
            <StaticBotCard
              key={mosheBot.id}
              name={mosheBot.name}
              icon={mosheBot.icon}
              subtitle={mosheBot.subtitle}
              botId={mosheBot.id}
            />
          </div>

          <div className="text-center mb-10">
            <p className="text-2xl font-bold">
            ברשותכם 30 דקות לעבודה עם הסוכנים ו-15 דקות לעבודה על המצגת המסכמת
            </p>
          </div>
        

          <div className="flex justify-center">
            <Button 
              size="lg" 
              className="mx-auto px-10 py-8 rtl text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              style={{ 
                background: "linear-gradient(45deg, #4285F4, #9266CC)",
                border: "none"
              }}
              onClick={() => navigate("/challenge")}
            >
              להתחיל את המסע
              <ArrowLeft className="mr-3 w-8 h-8" />
            </Button>
          </div>
        </div>
      </div>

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
                <li className={lastClickedBotId === 1 ? botGradientClasses[1] : ""}>1. בעזרת חכמה - דיוק האתגר – מציאת מקרה ספציפי שנרצה להתמקד בו</li>
                <li className={lastClickedBotId === 2 ? botGradientClasses[2] : ""}>2. בעזרת רשע - מציאת פתרון חדשני, יצירתי וישים</li>
                <li className={lastClickedBotId === 3 ? botGradientClasses[3] : ""}>3. MVP – בעזרת תם - בניית מוצר ראשוני לבחינה לפיילוט של הפתרון</li>
                <li className={lastClickedBotId === 4 ? botGradientClasses[4] : ""}>4. בעזרת זו שאינה יודעת לשאול - כתיבת פיץ' – איך לספר "ולמכור" את סיפור הפתרון</li>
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
    </BlobBackground>
  );
}
