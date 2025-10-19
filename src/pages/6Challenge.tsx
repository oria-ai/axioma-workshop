import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Rocket, Server, Zap, ChevronsUp, Lightbulb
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
    { id: 3, name: "ניתוח הבעיה", path: "/process", icon: <img src="/1.png" alt="חכם" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 4, name: "פריצת גבולות", path: "/process?bot=creativity", icon: <img src="/2.png" alt="פריצת גבולות" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 5, name: "ניסויים וקסמים", path: "/process?bot=decision", icon: <img src="/3.png" alt="ניסויים וקסמים" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 6, name: "סיפורים קצרים", path: "/process?bot=refinement", icon: <img src="/4.png" alt="סיפורים קצרים" className="w-10 h-10 rounded-full object-cover" />, visited: false },
    { id: 7, name: "שופטת", path: "/summary", icon: <img src="/5.png" alt="סיפורים קצרים" className="w-10 h-10 rounded-full object-cover" />, visited: false },    ];
  
  // Real challenge data with use cases and solution examples
  const challengeExamples: Challenge[] = [
    {
      id: "fast-forward",
      title: "FAST FORWARD",
      subtitle: "שדרוג שירותים לתושבים",
      description: "איך ניתן לשדרג את השירותים שאנחנו מספקים לתושבים באמצעות טכנולוגיות מתקדמות כדי לעמוד בקצב השינוי המהיר?",
      detailedDescription: "העולם הדיגיטלי מתקדם בקצב חסר תקדים, עם טכנולוגיות חדשות שמעצבות מחדש את האופן שבו ארגונים עובדים. כנותני שירות לתושבים אנחנו כבר מספקים שירותים דיגיטליים מתקדמים, אבל איך נוכל לנצל כלים חדשניים כדי להפוך את השירות שלנו למהיר, חכם ויעיל עוד יותר? האתגר הוא לא רק לשפר את מה שכבר קיים, אלא לחשוב מחדש על הדרך שבה אנחנו מפתחים, מציעים ומטמיעים שירותים, כך שהם יהיו מותאמים למציאות המשתנה, יאפשרו עבודה חלקה יותר, יפחיתו חסמים, וישפרו את הפרודוקטיביות והשירות לתושב עצמו.",
      icon: <Zap size={24} />,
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
      detailedDescription: "עבודת המשרדים הציבוריים רצופה במשימות אדמיניסטרטיביות מורכבות, שדורשות זמן ומשאבים רבים. העולם העסקי מתקדם לעבר אוטומציה, עבודה על ניתוח הבעיה וכלים מבוססי דאטה, וזה בדיוק הזמן לוודא שגם השירותים שאנחנו מספקים יהיו בחזית החדשנות. האתגר הוא לשלב טכנולוגיות מתקדמות, להפחית תהליכים ידניים ולייעל את העבודה, כך שהעובדים יוכלו להתמקד במשימות החשובות באמת – במקום להתעסק בניירת, אישורים ומעקב ידני.",
      icon: <ChevronsUp size={24} />,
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
      title: "Develop the Delivery",
      subtitle: "פיתוח פתרונות ויישום חכם",
      description: "איך ניתן לשפר את תהליכי הפיתוח בעזרת טכנולוגיות מתקדמות, ולהפוך אותם לחכמים ומהירים יותר ולזרז את ה Delivery ומבלי לפגוע באיכות",
      detailedDescription: "בעולם שבו קצב הפיתוח והחדשנות רק הולך וגובר, השיטות המסורתיות לפיתוח ושחרור מוצרים דיגיטליים כבר לא מספיקות. כמובילים בארגון, אנחנו מחויבים לספק למחלקות הפיתוח והטכנולוגיות כלים שמאפשרים להם לפתח, לשדרג ולשחרר שירותים דיגיטליים במהירות ובאיכות גבוהה. האתגר הוא לא רק להאיץ את תהליכי ה-Delivery, אלא גם לייעל אותם באמצעות חדשנות, אוטומציה, שיטות עבודה מתקדמות וכלים מודרניים שיבטיחו עמידה בדרישות, שיפור ביצועים וחוויית משתמש טובה יותר.",
      icon: <Rocket size={24} />,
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
      title: "אתגר פתוח משולחן העבודה",
      subtitle: "זיהוי אתגר מערכתי",
      description: "חשבו על אתגר משמעותי בעל אימפקט גדול על העשייה הציבורית שלכם. נושא רוחבי שאתם רוצים לשפר בארגון.",
      detailedDescription: "1. השפעה מערכתית, לא נקודתית - בחרו נושא שיש לו השפעה רחבה על הארגון או על תחום העשייה הציבורית שלכם, ולא רק על יחידה אחת או פרויקט מצומצם.\n2. אימפקט ציבורי ממשי - שאלו את עצמכם – אם נצליח לפתור את האתגר הזה, מי ירוויח? האם הציבור, השטח או עובדים אחרים ירגישו שינוי אמיתי?\n3. אתגר שנמצא בידיים שלכם - התמקדו באתגר שאתם כמנכ״לים יכולים להשפיע עליו – באמצעות החלטות, תעדוף, מדיניות או תהליכים ארגוניים.\n4. נושא רוחבי ומתמשך - אתגר שחוצה יחידות, תחומים או רמות ניהול, ומצריך שיתוף פעולה בין גורמים שונים בארגון או בממשלה.\n5. בעיה ולא פתרון - הגדירו את הבעיה ולא את הדרך לפתרון. לדוגמה: \"שיפור שיתופי פעולה בין אגפים\" ולא \"בניית פורטל לשיתוף מידע\".\n6. פוטנציאל לשינוי אמיתי - בחרו נושא שאם תעשו בו התקדמות – תהיה לכך השפעה ניכרת על הביצועים, על השירות או על תרבות הארגון.",
      icon: <Lightbulb size={24} />,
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
    <BlobBackground>
      <SiteHeader steps={steps} currentStepId={2} />
      
      <div className="container min-h-screen px-4 py-2 flex flex-col rtl">
        <Header 
          title="הגדירו אתגר" 
          subtitle={[
            "לחצו על שמות נושאי האתגרים למידע נוסף ולתחילת התהליך",
            "שימו לב - אתגר ולא פתרון. הגדירו את הבעיה ולא את הדרך לפתרון.",
            'לדוגמא - "שיפור שיתופי פעולה בין אגפים" ולא "בניית פורטל לשיתוף מידע".'
          ]}
          className="py-4"
        />
        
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
    </BlobBackground>
  );
}
