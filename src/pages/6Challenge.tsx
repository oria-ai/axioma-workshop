import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Rocket, Zap, ChevronsUp, Lightbulb
} from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import ChallengeCard from "@/components/ChallengeCard";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

interface Challenge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription: string;
  icon: React.ReactNode;
  color: "blue" | "purple" | "orange" | "teal";
  ask: string;
  useCase: {
    title: string;
    description: string;
  };
  solutionExample: {
    title: string;
    description: string;
  };
}

export default function Challenge() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingChallenge, setPendingChallenge] = useState<Challenge | null>(null);
  // Real challenge data with use cases and solution examples
  const challengeExamples: Challenge[] = [
    {
      id: "fast-forward",
      title: "קדימה במלוא העוצמה",
      subtitle: "שדרוג שירותים לתושבים",
      description: "איך ניתן לשדרג את השירותים שאנחנו מספקים לתושבים באמצעות טכנולוגיות מתקדמות כדי לעמוד בקצב השינוי המהיר?",
      detailedDescription: "העולם הדיגיטלי מתקדם בקצב חסר תקדים, עם טכנולוגיות חדשות שמעצבות מחדש את האופן שבו ארגונים עובדים. כנותני שירות לתושבים אנחנו כבר מספקים שירותים דיגיטליים מתקדמים, אבל איך נוכל לנצל כלים חדשניים כדי להפוך את השירות שלנו למהיר, חכם ויעיל עוד יותר? האתגר הוא לא רק לשפר את מה שכבר קיים, אלא לחשוב מחדש על הדרך שבה אנחנו מפתחים, מציעים ומטמיעים שירותים, כך שהם יהיו מותאמים למציאות המשתנה, יאפשרו עבודה חלקה יותר, יפחיתו חסמים, וישפרו את הפרודוקטיביות והשירות לתושב עצמו.",
      icon: <img src="/fast.svg" alt="fast" className="w-5 h-7" />,
      color: "purple",
      ask: "שדרוג השירות למשרדים הממשלתיים",
      useCase: {
        title: "מקרה בוחן",
        description: "המשתתפים נדרשים להציע פתרונות טכנולוגיים שיאפשרו שירותים דינמיים, מהירים ויעילים יותר, באמצעות אוטומציה, בינה מלאכותית וניתוח נתונים חכם."
      },
      solutionExample: {
        title: "דוגמה לפתרון: מערכת AI לניהול וניתוח נתונים ממשלתיים בזמן אמת",
        description: "פיתוח מערכת מבוססת בינה מלאכותית שתנתח נתונים ציבוריים בזמן אמת, תספק תחזיות מבוססות נתונים, תייעל תהליכי קבלת החלטות, ותאפשר שירותים מותאמים אישית לכל משרד. לדוגמה: משרד התחבורה יקבל התראות חכמות על עומסים בתחנות רישוי ויוכל להקצות משאבים בהתאם, או משרד הרווחה יוכל לזהות מראש אזורים שבהם יש צורך בשירותי סיוע נוספים. ובהקבלה שירותים דומים ברשויות המקומיות."
      }
    },
    {
      id: "productivity",
      title: "פרודוקטיביות 2.0",
      subtitle: "שיפור תהליכים פנים - ארגוניים",
      description: "איך ניתן לרתום כלים דיגיטליים וחדשנות כדי להפחית עומס אדמיניסטרטיבי ולשפר את זרימת העבודה בתוך הארגונים הציבוריים?",
      detailedDescription: "עבודת המשרדים הציבוריים רצופה במשימות אדמיניסטרטיביות מורכבות, שדורשות זמן ומשאבים רבים. העולם העסקי מתקדם לעבר אוטומציה, עבודה על ניתוח הבעיה וכלים מבוססי דאטה, וזה בדיוק הזמן לוודא שגם השירותים שאנחנו מספקים יהיו בחזית החדשנות. האתגר הוא לשלב טכנולוגיות מתקדמות, להפחית תהליכים ידניים ולייעל את העבודה, כך שהעובדים יוכלו להתמקד במשימות החשובות באמת - במקום להתעסק בניירת, אישורים ומעקב ידני.",
      icon: <img src="/up.svg" alt="up" className="w-5 h-5" />,
      color: "teal",
      ask: "שיפור הפרודוקטיביות",
      useCase: {
        title: "מקרה בוחן",
        description: "עובדי משרדים ציבוריים מקדישים זמן רב לטיפול במסמכים, חותמות, ואישורים ידניים. המשתתפים נדרשים להציע פתרונות טכנולוגיים שיצמצמו את העומס באמצעות כלים דיגיטליים, אוטומציה ובינה מלאכותית."
      },
      solutionExample: {
        title: "דוגמה לפתרון: צ'אטבוט AI לטיפול במשימות אדמיניסטרטיביות ושירות פנימי לעובדים",
        description: "צ'אטבוט מבוסס AI שיוכל לטפל באישורי מסמכים, תיאום פגישות, הפקת דוחות, ומתן תשובות לעובדים, במקום שיהיו צריכים לבצע זאת ידנית. לדוגמה: עובד שמחפש מידע על תהליך אישור מסמכים יוכל לשאול את הצ'אטבוט, שיספק תשובה מדויקת ומיידית, במקום שהוא יצטרך לשלוח מייל ולהמתין למענה."
      }
    },
    {
      id: "develop-delivery",
      title: "develop the delivery",
      subtitle: "פיתוח פתרונות ויישום חכם",
      description: "איך ניתן לשפר את תהליכי הפיתוח בעזרת טכנולוגיות מתקדמות, ולהפוך אותם לחכמים ומהירים יותר ולזרז את ה Delivery ומבלי לפגוע באיכות",
      detailedDescription: "בעולם שבו קצב הפיתוח והחדשנות רק הולך וגובר, השיטות המסורתיות לפיתוח ושחרור מוצרים דיגיטליים כבר לא מספיקות. כמובילים בארגון, אנחנו מחויבים לספק למחלקות הפיתוח והטכנולוגיות כלים שמאפשרים להם לפתח, לשדרג ולשחרר שירותים דיגיטליים במהירות ובאיכות גבוהה. האתגר הוא לא רק להאיץ את תהליכי ה-Delivery, אלא גם לייעל אותם באמצעות חדשנות, אוטומציה, שיטות עבודה מתקדמות וכלים מודרניים שיבטיחו עמידה בדרישות, שיפור ביצועים וחוויית משתמש טובה יותר.",
      icon: <img src="/rocket.svg" alt="rocket" className="w-6 h-6" />,
      color: "orange",
      ask: "שיפור תהליכי הפיתוח",
      useCase: {
        title: "מקרה בוחן",
        description: "כיום, לכל שינוי קטן במערכת ציבורית יש תהליכי אישור ובדיקות ארוכים, מה שמוביל לעיכובים משמעותיים בפריסה של שירותים חדשים. המשתתפים נדרשים להציע פתרונות טכנולוגיים שיאפשרו פיתוח ושחרור מהיר של שירותים דיגיטליים, מבלי לפגוע באבטחת מידע ובאיכות התוצרים."
      },
      solutionExample: {
        title: "דוגמה לפתרון: AI לשיפור DevOps ובדיקות אוטומטיות",
        description: "שילוב בינה מלאכותית בתהליכי הפיתוח שתנתח את קוד המקור בזמן אמת, תזהה באגים אפשריים, תייעל בדיקות אוטומטיות ותציע אופטימיזציה לקוד. לדוגמה: מערכת AI שתזהה איזה חלקים בקוד נוטים לגרום לבעיות, תבצע תיקונים אוטומטיים, ותתריע לפני שגיאות קריטיות, מה שיאפשר שחרור מהיר של שירותים דיגיטליים ללא צורך בבדיקות ידניות ממושכות."
      }
    },
    {
      id: "open-challenge",
      title: "אתגר פתוח",
      subtitle: "זיהוי אתגר מערכתי",
      description: "חשבו על אתגר משמעותי בעל אימפקט גדול על העשייה הציבורית שלכם. נושא רוחבי שאתם רוצים לשפר בארגון.",
      detailedDescription: "1. השפעה מערכתית, לא נקודתית - בחרו נושא שיש לו השפעה רחבה על הארגון או על תחום העשייה הציבורית שלכם, ולא רק על יחידה אחת או פרויקט מצומצם.\n2. אימפקט ציבורי ממשי - שאלו את עצמכם - אם נצליח לפתור את האתגר הזה, מי ירוויח? האם הציבור, השטח או עובדים אחרים ירגישו שינוי אמיתי?\n3. אתגר שנמצא בידיים שלכם - התמקדו באתגר שאתם כמנכ״לים יכולים להשפיע עליו - באמצעות החלטות, תעדוף, מדיניות או תהליכים ארגוניים.\n4. נושא רוחבי ומתמשך - אתגר שחוצה יחידות, תחומים או רמות ניהול, ומצריך שיתוף פעולה בין גורמים שונים בארגון או בממשלה.\n5. בעיה ולא פתרון - הגדירו את הבעיה ולא את הדרך לפתרון. לדוגמה: \"שיפור שיתופי פעולה בין אגפים\" ולא \"בניית פורטל לשיתוף מידע\".\n6. פוטנציאל לשינוי אמיתי - בחרו נושא שאם תעשו בו התקדמות - תהיה לכך השפעה ניכרת על הביצועים, על השירות או על תרבות הארגון.",
      icon: <img src="/tip.svg" alt="tip" className="w-6 h-6" />,
      color: "blue",
      ask: "הגדירו את האתגר שלכם",
      useCase: {
        title: "",
        description: ""
      },
      solutionExample: {
        title: "",
        description: ""
      }
    }
  ];

  const resetChallengeData = (challenge: Challenge) => {
    // Save challenge to localStorage to use throughout the app
    localStorage.setItem("ideaIncubatorChallenge", JSON.stringify({
      id: challenge.id,
      title: challenge.title,
      subtitle: challenge.subtitle,
      description: challenge.description,
      detailedDescription: challenge.detailedDescription,
      ask: challenge.ask,
      useCase: challenge.useCase,
      solutionExample: challenge.solutionExample,
    }));
    
    // Reset all chat histories for all bot types
    localStorage.removeItem("ideaIncubator_question_chat");
    localStorage.removeItem("ideaIncubator_creativity_chat");
    localStorage.removeItem("ideaIncubator_decision_chat");
    localStorage.removeItem("ideaIncubator_refinement_chat");
    
    // Reset all conclusion values
    localStorage.removeItem("ideaIncubator_question_conclusion");
    localStorage.removeItem("ideaIncubator_creativity_conclusion");
    localStorage.removeItem("ideaIncubator_decision_conclusion");
    localStorage.removeItem("ideaIncubator_refinement_conclusion");
    
    // Dispatch event to notify that conclusions have been reset
    window.dispatchEvent(new CustomEvent('conclusionUpdated'));
    
    // Navigate to process page at the first step (questions bot)
    navigate("/process");
  };

  const handleChallengeSelect = (challenge: Challenge) => {
    // Check if a challenge has already been selected
    const existingChallengeJSON = localStorage.getItem("ideaIncubatorChallenge");
    
    if (existingChallengeJSON) {
      // Parse the existing challenge
      const existingChallenge = JSON.parse(existingChallengeJSON);
      
      // If the same challenge is selected, just navigate without resetting
      if (existingChallenge.id === challenge.id) {
        navigate("/process");
        return;
      }
      
      // If different challenge, show confirmation dialog
      setPendingChallenge(challenge);
      setShowConfirmDialog(true);
      return;
    }
    
    // If no challenge exists yet, proceed with selection
    resetChallengeData(challenge);
  };

  const confirmChallengeChange = () => {
    if (pendingChallenge) {
      resetChallengeData(pendingChallenge);
      setShowConfirmDialog(false);
    }
  };
  
  return (
    <div 
      className="min-h-screen relative" 
      dir="rtl"
    >
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg2.png')" }}
      />
      
      <div className="relative z-10">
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
              הגדירו אתגר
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

        <div className="container min-h-[calc(100vh-5.5rem)] px-4 py-2 flex flex-col">
          <div className="text-center py-4">
            <div className="text-lg leading-relaxed font-semibold max-w-3xl mx-auto" style={{ color: '#192846' }}>
              <p className="mb-1">לחצו על שמות נושאי האתגרים למידע נוסף ולתחילת התהליך</p>
              <p className="mb-1">שימו לב - אתגר ולא פתרון. הגדירו את הבעיה ולא את הדרך לפתרון.</p>
              <p>לדוגמא - "שיפור שיתופי פעולה בין אגפים" ולא "בניית פורטל לשיתוף מידע".</p>
            </div>
          </div>
          
          <div className="flex-1 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {challengeExamples.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  id={challenge.id}
                  title={challenge.title}
                  subtitle={challenge.subtitle}
                  description={challenge.description}
                  detailedDescription={challenge.detailedDescription}
                  ask={challenge.ask}
                  icon={challenge.icon}
                  color={challenge.color}
                  onClick={() => handleChallengeSelect(challenge)}
                  useCase={challenge.useCase}
                  solutionExample={challenge.solutionExample}
                  isOpenChallenge={challenge.id === "open-challenge"}
                />
              ))}
            </div>
          </div>
        </div>

        <SiteFooter />
      </div>

      {/* Challenge Change Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="w-auto max-w-md h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold mb-2 text-center">התחלה מחדש</DialogTitle>
            <DialogDescription className="text-center">
              כבר התחלתם תהליך עם אתגר אחר, הבאים תרצו לשנות אתגר?<br></br>
שינוי אתגר יתחיל את התהליך מחדש
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              לא
            </Button>
            <Button onClick={confirmChallengeChange}>
              כן
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
