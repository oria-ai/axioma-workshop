import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Rocket, Server, Zap, ChevronsUp
} from "lucide-react";
import Header from "@/components/Header";
import BlobBackground from "@/components/BlobBackground";
import SiteHeader, { Step } from "@/components/SiteHeader";
import ChallengeCard from "@/components/ChallengeCard";
import { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Challenge {
  id: string;
  title: string;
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

// Extend the Step interface to include the icon property
interface ExtendedStep extends Step {
  icon?: ReactNode;
  visited?: boolean;
}

export default function Challenge() {
  const navigate = useNavigate();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingChallenge, setPendingChallenge] = useState<Challenge | null>(null);
  
  // Define the application steps for the workshop flow
  const steps: ExtendedStep[] = [
    { id: 1, name: "הסבר", path: "/workshop", visited: true },
    { id: 2, name: "האתגר", path: "/challenge", visited: true },
    { id: 3, name: "חכמה", path: "/process", icon: <img src="/smart.webp" alt="חכם" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 4, name: "רשע", path: "/process?bot=creativity", icon: <img src="/evil.webp" alt="רשע" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 5, name: "תם", path: "/process?bot=decision", icon: <img src="/tam.webp" alt="תם" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 6, name: "שאינה יודעת לשאול", path: "/process?bot=refinement", icon: <img src="/noask.webp" alt="שאינה יודעת לשאול" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 7, name: "שיפוט", path: "/summary", icon: <img src="/moshe.webp" alt="שאינה יודעת לשאול" className="w-10 h-10 rounded-full object-cover" />, visited: false },    ];
  
  // Real challenge data with use cases and solution examples
  const challengeExamples: Challenge[] = [
    {
      id: "fast-forward",
      title: "FAST FORWARD",
      description: "איך ניתן לשדרג את השירותים שאנחנו מספקים למשרדים הממשלתיים באמצעות טכנולוגיות מתקדמות כדי לעמוד בקצב השינוי המהיר?",
      detailedDescription: "העולם הדיגיטלי מתקדם בקצב חסר תקדים, עם טכנולוגיות חדשות שמעצבות מחדש את האופן שבו ארגונים עובדים. כמערך הדיגיטל הלאומי, אנחנו כבר מספקים למשרדים הממשלתיים שירותים דיגיטליים מתקדמים, אבל איך נוכל לנצל כלים חדשניים כדי להפוך את השירות שלנו למהיר, חכם ויעיל עוד יותר? האתגר הוא לא רק לשפר את מה שכבר קיים, אלא לחשוב מחדש על הדרך שבה אנחנו מפתחים, מציעים ומטמיעים שירותים, כך שהם יהיו מותאמים למציאות המשתנה, יאפשרו עבודה חלקה יותר, יפחיתו חסמים, וישפרו את הפרודוקטיביות והשירות למשרדים עצמם.",
      icon: <Zap size={24} />,
      color: "purple",
      ask: "שדרוג השירות למשרדים הממשלתיים",
      useCase: {
        title: "מקרה בוחן",
        description: "כיום, משרדים ממשלתיים מסתמכים על שירותים דיגיטליים קיימים, אך פעמים רבות הם אינם מותאמים אישית לצרכים המשתנים של כל משרד. המשתתפים נדרשים להציע פתרונות טכנולוגיים שיאפשרו שירותים דינמיים, מהירים ויעילים יותר, באמצעות אוטומציה, בינה מלאכותית וניתוח נתונים חכם."
      },
      solutionExample: {
        title: "דוגמה לפתרון: מערכת AI לניהול וניתוח נתונים ממשלתיים בזמן אמת",
        description: "פיתוח מערכת מבוססת בינה מלאכותית שתנתח נתונים ממשלתיים בזמן אמת, תספק תחזיות מבוססות נתונים, תייעל תהליכי קבלת החלטות, ותאפשר שירותים מותאמים אישית לכל משרד. לדוגמה: משרד התחבורה יקבל התראות חכמות על עומסים בתחנות רישוי ויוכל להקצות משאבים בהתאם, או משרד הרווחה יוכל לזהות מראש אזורים שבהם יש צורך בשירותי סיוע נוספים."
      }
    },
    {
      id: "develop-delivery",
      title: "Develop the Delivery",
      description: "איך ניתן לשפר את תהליכי הפיתוח בעזרת טכנולוגיות מתקדמות, ולהפוך אותם לחכמים ומהירים יותר ולזרז את ה Delivery ומבלי לפגוע באיכות",
      detailedDescription: "בעולם שבו קצב הפיתוח והחדשנות רק הולך וגובר, השיטות המסורתיות לפיתוח ושחרור מוצרים דיגיטליים כבר לא מספיקות. כמערך הדיגיטל הלאומי, אנחנו מחויבים לספק למשרדים הממשלתיים כלים שמאפשרים להם לפתח, לשדרג ולשחרר שירותים דיגיטליים במהירות ובאיכות גבוהה. האתגר הוא לא רק להאיץ את תהליכי ה-Delivery, אלא גם לייעל אותם באמצעות חדשנות, אוטומציה, שיטות עבודה מתקדמות וכלים מודרניים שיבטיחו עמידה בדרישות, שיפור ביצועים וחוויית משתמש טובה יותר.",
      icon: <Rocket size={24} />,
      color: "orange",
      ask: "שיפור תהליכי הפיתוח",
      useCase: {
        title: "מקרה בוחן",
        description: "כיום, לכל שינוי קטן במערכת ממשלתית יש תהליכי אישור ובדיקות ארוכים, מה שמוביל לעיכובים משמעותיים בפריסה של שירותים חדשים. המשתתפים נדרשים להציע פתרונות טכנולוגיים שיאפשרו פיתוח ושחרור מהיר של שירותים דיגיטליים, מבלי לפגוע באבטחת מידע ובאיכות התוצרים."
      },
      solutionExample: {
        title: "דוגמה לפתרון: AI לשיפור DevOps ובדיקות אוטומטיות",
        description: "שילוב בינה מלאכותית בתהליכי הפיתוח שתנתח את קוד המקור בזמן אמת, תזהה באגים אפשריים, תייעל בדיקות אוטומטיות ותציע אופטימיזציה לקוד. לדוגמה: מערכת AI שתזהה איזה חלקים בקוד נוטים לגרום לבעיות, תבצע תיקונים אוטומטיים, ותתריע לפני שגיאות קריטיות, מה שיאפשר שחרור מהיר של שירותים דיגיטליים ללא צורך בבדיקות ידניות ממושכות."
      }
    },
    {
      id: "cloud",
      title: "ענן בלי סערות",
      description: "איך ניתן לנצל חדשנות למעבר לענן בצורה אופטימלית, תוך צמצום סיכונים ושמירה על יציבות השירותים הממשלתיים?",
      detailedDescription: "המעבר לענן הוא אחד המהלכים המשמעותיים ביותר במגזר הציבורי, עם פוטנציאל אדיר לייעול תהליכים, שיפור ביצועים וחיסכון בעלויות. אך לצד היתרונות, מדובר במהלך מורכב שדורש תכנון קפדני, אינטגרציה חלקה והתאמות טכנולוגיות כדי להבטיח מעבר ללא כשלים או אובדן מידע. האתגר הוא לפתח ולספק פתרונות שמאפשרים למשרדים הממשלתיים לבצע מיגרציה לענן בצורה חכמה, מבוקרת ומאובטחת, תוך שמירה על המשכיות תפקודית ומינימום הפרעה למשתמשים.",
      icon: <Server size={24} />,
      color: "blue",
      ask: "מעבר לענן בצורה בטוחה",
      useCase: {
        title: "מקרה בוחן",
        description: "למרות היתרונות של המעבר לענן, הוא כרוך באתגרים של שמירה על אבטחת מידע, המשכיות תפקודית ומינימום השבתות. המשתתפים מתבקשים להציע פתרונות שיאפשרו מיגרציה חכמה לענן, תוך שימוש בטכנולוגיות חדשניות כמו AI ואוטומציה."
      },
      solutionExample: {
        title: "דוגמה לפתרון: AI לניהול תהליך מיגרציה ואופטימיזציה של תשתיות ענן",
        description: "מערכת מבוססת בינה מלאכותית שתנהל את תהליך המעבר לענן של מערכות ממשלתיות, תנתח אילו נתונים ותהליכים יש להעביר קודם, תבצע בדיקות איכות ואבטחה בזמן אמת, ותבטיח מעבר חלק ללא תקלות. לדוגמה: מערכת AI שתזהה איזה יישומים ותהליכים רגישים ידרשו התאמות מיוחדות לפני המעבר לענן, תציע פתרונות אופטימליים לכל משרד, ותעקוב אחר ביצועי המערכות לאחר ההעברה."
      }
    },
    {
      id: "productivity",
      title: "פרודוקטיביות 2.0",
      description: "איך ניתן לרתום כלים דיגיטליים וחדשנות כדי להפחית עומס אדמיניסטרטיבי ולשפר את זרימת העבודה בארגונים ממשלתיים?",
      detailedDescription: "עבודת המשרדים הממשלתיים רצופה במשימות אדמיניסטרטיביות מורכבות, שדורשות זמן ומשאבים רבים. העולם העסקי מתקדם לעבר אוטומציה, עבודה חכמה וכלים מבוססי דאטה, וזה בדיוק הזמן לוודא שגם השירותים שאנחנו מספקים יהיו בחזית החדשנות. האתגר הוא לשלב טכנולוגיות מתקדמות, להפחית תהליכים ידניים ולייעל את העבודה, כך שהעובדים יוכלו להתמקד במשימות החשובות באמת – במקום להתעסק בניירת, אישורים ומעקב ידני.",
      icon: <ChevronsUp size={24} />,
      color: "teal",
      ask: "שיפור הפרודוקטיביות",
      useCase: {
        title: "מקרה בוחן",
        description: "עובדי משרדים ממשלתיים מקדישים זמן רב לטיפול במסמכים, חותמות, ואישורים ידניים. המשתתפים נדרשים להציע פתרונות טכנולוגיים שיצמצמו את העומס באמצעות כלים דיגיטליים, אוטומציה ובינה מלאכותית."
      },
      solutionExample: {
        title: "דוגמה לפתרון: צ'אטבוט AI לטיפול במשימות אדמיניסטרטיביות ושירות פנימי לעובדים",
        description: "צ'אטבוט מבוסס AI שיוכל לטפל באישורי מסמכים, תיאום פגישות, הפקת דוחות, ומתן תשובות לעובדים, במקום שיהיו צריכים לבצע זאת ידנית. לדוגמה: עובד שמחפש מידע על תהליך אישור מסמכים יוכל לשאול את הצ'אטבוט, שיספק תשובה מדויקת ומיידית, במקום שהוא יצטרך לשלוח מייל ולהמתין למענה."
      }
    }
  ];

  const resetChallengeData = (challenge: Challenge) => {
    // Save challenge to localStorage to use throughout the app
    localStorage.setItem("ideaIncubatorChallenge", JSON.stringify({
      id: challenge.id,
      title: challenge.title,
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
    <BlobBackground>
      <SiteHeader steps={steps} currentStepId={2} />
      
      <div className="container min-h-screen px-4 py-2 flex flex-col rtl">
        <Header 
          title="בחרו אתגר" 
          subtitle="לחצו על האתגרים למידע נוסף ולבחירת האתגר"
          className="py-4"
        />
        
        <div className="flex-1 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {challengeExamples.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                id={challenge.id}
                title={challenge.title}
                description={challenge.description}
                detailedDescription={challenge.detailedDescription}
                ask={challenge.ask}
                icon={challenge.icon}
                color={challenge.color}
                onClick={() => handleChallengeSelect(challenge)}
                useCase={challenge.useCase}
                solutionExample={challenge.solutionExample}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Challenge Change Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="w-auto max-w-md h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold mb-2 text-center">שינוי אתגר</DialogTitle>
            <DialogDescription className="text-center">
              האם תרצו לשנות אתגר?<br></br>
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
    </BlobBackground>
  );
}
