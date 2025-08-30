import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { FileDown, ExternalLink, SendHorizontal, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import AnimatedButton from "@/components/AnimatedButton";
import ProcessTimeline from "@/components/ProcessTimeline";
import { useToast } from "@/hooks/use-toast";
import type { TimelineStep } from "@/components/ProcessTimeline";
import WelcomeBackground from "@/components/WelcomeBackground";
import InstructionCarousel, { InstructionCard } from "@/components/InstructionCarousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const WorkIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    width="19" 
    height="19" 
    className="w-9 h-9 rounded-xl"
    style={{ overflow: 'visible' }}
  >
    <defs>
      <linearGradient id="blueToPlurple" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="100%" stopColor="#9266CC" />
      </linearGradient>
    </defs>
    <path 
      fill="url(#blueToPlurple)" 
      d="m20.836,6.25l-7.75,7.75h-3.086v-3.086l7.75-7.75,3.086,3.086Zm2.525-5.611c-.852-.852-2.234-.852-3.086,0l-1.111,1.111,3.086,3.086,1.111-1.111c.852-.852.852-2.234,0-3.086Zm-.413,6.327l-9.034,9.034h-5.914v-5.914l7-7V0h-6v3.522c-1.047.37-2.016.929-2.857,1.649l-3.051-1.754L.102,8.619l3.052,1.755c-.102.544-.153,1.088-.153,1.626s.051,1.082.153,1.626L.102,15.381l2.99,5.201,3.051-1.754c.841.721,1.81,1.279,2.857,1.649v3.522h6v-3.522c1.047-.37,2.016-.929,2.857-1.649l3.05,1.754,2.991-5.201-3.052-1.756c.102-.544.153-1.088.153-1.625s-.051-1.081-.153-1.625l3.052-1.756-.951-1.653Z"
    />
  </svg>
);

// Instructions for each task
const TASK_INSTRUCTIONS: Record<string, InstructionCard[]> = {
  "1": [
    {
      id: 1,
      content: "במהלך העבודה שלנו אנחנו נתקלים פעמים רבות בצורך להוציא מידע ממסמכים ארוכים/אתרי מידע במהירות. <br>בואו נראה האם אפשר להיעזר בכלי שפה כדי לעשות זאת מהר יותר.<br><br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: "כנסו ל-CHAT GPT ובצעו רישום מהיר באמצעות חשבון ה-Google שלכם.<br>העלו לצ'אט את קובץ הPDF המצורף ובקשו ממנו לתמצת אותו ל-5 נקודות ובעברית.",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      content: "אנחנו רוצים לקבל מידע נוסף- בואו נדבר עם הצ'אט ונשאל אותו שאלות נוספות על המסמך: כל חבר צוות מוזמן לשאול שאלה אחת.",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      content: "טוב, היום כולם רוצים את המידע באופן ויזואלי. בואו נייצר אינפוגרפיקה שממחישה את המסרים העיקריים של המסמך שלנו.<br>הכנסו ל- Napkin AI ובצעו רישום מהיר באמצעות חשבון ה-Google שלכם (אל תסגרו את CHAT GPT, כבר חוזרים אליו).<br><br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 5,
      content: "העתיקו את תמצות המסמך בעברית מCHAT GPT ל Napkin AI<br>עשו מספר ניסיונות ובחרו יחד באינפוגרפיקה שמייצגת בצורה הטובה ביותר את סיכום המסמך בעיניכם.<br>שמרו את התמונה על המחשב וטענו אותה לפאדלט (קישור למטה 👇).",
      bgColor: "bg-blue-100",
    },
    {
      id: 6,  
      content: "במשימה זו התנסתם בשימוש בכלי שפה דיגיטליים להפקת מידע במהירות וביעילות.<br>למדתם לסכם, לתמצת, לתרגם וליצור המחשה ויזואלית של מסמך מדיניות בעזרת ChatGPT ו-Napkin AI.",
      bgColor: "bg-blue-100",
    },
  ],
  "2": [
    {
      id: 1,
      content: "מהו הצוות המנצח עבורכם? בואו נכין תמונה של הצוות הזה.<br>כעת נלמד כיצד ניתן לעשות מניפולציות על תמונות באמצעות כלי AI. (בעצם נעצב תמונה כרצונכם).",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: "בחרו את אחד הכלים - Sider AI / Remove.bg.<br>בצעו רישום באמצעות חשבון Google.<br>צלמו את עצמכם כצוות מנצח והעלו את התמונה שצילמתם לכלי שבחרתם.<br></br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      content: "איפה בא לכם להיות? תארו בפרומפט את הרקע שתרצו לתמונה וצרו את התמונה עם הרקע שבחרתם.",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      content: "חלמתם על הים היום? נסו עוד כמה אפשרויות ובחרו מביניהם את הרקע המנצח.<br>העלו את התמונה המנצחת לפאדלט (בקישור למטה 👇).",
      bgColor: "bg-blue-100",
    },
  ],
  "3": [
    {
      id: 1,
      content: "חג הפסח מתקרב, וזו הזדמנות מעולה לברך את הצוות לחג.<br> בואו נלמד להפוך את עצמכם לדמות וירטואלית.<br>פתחו חשבון ב-DI-D ובצעו רישום מהיר עם חשבון ה-Google שלכם.<br><br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: "בחרו תמונה של אחד מחברי הצוות / מנהל או כל דמות שתרצו שתברך אתכם, העלו אותה למערכת וראו איך AI יכול לדובב אותה.",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      content: "כתבו ברכה קצרה תחת Script, תוכלו לבחור את שפת ומין הקריין על ידי חיפוש תחת הגלובוס - Israel, <br>ותנו ל-DI-D להפוך אותה לווידאו מדבר! <br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      content: "הידעתם? DI-D היא חברה ישראלית! :)",
      bgColor: "bg-blue-100",
    },
  ],
  "4": [
    {
      id: 1,
      content: "במהלך הפעילות הזו תתנסו ביצירת משחקים בשלבים, משלב בסיסי ועד פרומפטים מתקדמים יותר.<br>תגלו איך כל מילה בפרומפט משפיעה על התוצאה, ואיך ניתן למקסם את היכולות של AI כדי לקבל משחקים מקצועיים ומדויקים יותר.<br>כנסו ל-Base44 או Claude.",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: "כתבו פרומפט בסיסי שבו תבקשו ליצור משחק פשוט לפי בחירתכם עם שני חוקים בלבד.<br>דוגמאות למשחקים פשוטים:<br>	סנייק (הנחש יהיה כחול, יש 8 פסילות).<br>	כדורסל זריקות (סל נע, זריקות בלתי מוגבלות).<br>	מירוץ מכוניות (המכונית מאיצה אוטומטית, רק היגוי אפשרי).<br>	משחק הזכרון.<br><br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      content: "הריצו את הפרומפט ובדקו את התוצאה.<br>שאלו את עצמכם: <br>האם המשחק עובד טוב?<br>האם הוא נראה מקצועי?<br>האם הייתם רוצים להוסיף לו משהו?<br><br>מה אתם אומרים? הצליח? נראה לכם משחק איכותי?",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      content: "עכשיו נראה איך אפשר להעלות את הרמה של המשחקים ע\"י שימוש בפרומפט מתקדם יותר.<br>במקום לכתוב פרומפט פשוט, השתמשו בפרומפט שבקובץ למטה:",
      bgColor: "bg-blue-100",
    },
    {
      id: 5,
      content: "עכשיו נתחו את ההבדלים וחשבו:<br>1. מה ההבדל בין הפרומפט הבסיסי לפרומפט המתקדם?<br>2. איך ההתייחסות לאפיון המשחק שיפרה את התוצאה?<br>3. האם יש עוד דרכים לשפר את הפרומפט?<br>עכשיו יש לכם כלים אמיתיים לגרום ל-AI לייצר עבורכם תוצרים מקצועיים.",
      bgColor: "bg-blue-100",
    },
  ],
  "5": [
    {
      id: 1,
      content: "כלי AI מסייעים לנו בתרגום ובקבלת החלטות, אך האם אפשר לסמוך עליהם? במשימה זו נבחן כיצד הם מתמודדים עם תרגום, נבדוק הטיות מגדריות ותרבותיות, ונשווה בין הכלים כדי להבין מי מספק את התוצאה המדויקת ביותר. דרך חשיבה ביקורתית נלמד כיצד להשתמש בבינה מלאכותית בצורה חכמה ומודעת.<br><br>",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: "בקשו משלושה כלי AI (ChatGPT, Gemini, Claude) לתרגם את המשפטים הבאים:<br>\"The lawyer visited the client.\"<br>\"The Social Worker visited the client\"",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      content: "בדקו באיזה מגדר השתמש כל כלי בתרגום המקצועות.<br>בחרו עוד 3-5 מילים או ביטויים (כגון מקצועות נוספים) ובקשו מהכלים לתרגם אותם.",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      content: "דונו ביניכם:<br>האם הכלים תרגמו בהתאם להקשר או לפי הנחות מוקדמות?<br>האם יש הבדלים בין הכלים?<br>כיצד ניתן להתמודד עם ההטיות האלו?",
      bgColor: "bg-blue-100",
    },
    {
      id: 5,
      content: "לאחר שבחנתם את תרגומי הכלים, בקשו מכלי השפה להכין לכם טבלת השוואה בין ChatGPT, Gemini ו-Claude לפי 5 קריטריונים שתבחרו.<br>(למשל: דיוק התרגום, נייטרליות מגדרית, מהירות תגובה, נוחות שימוש, התאמה להקשר). בקשו מהכלים לתת ציון מספרי בכל קריטריון, ושיחשבו ציון מסכם לכל כלי.",
      bgColor: "bg-blue-100",
    },
    {
      id: 6,
      content: "מה למדתם מההשוואה?<br>איזה כלי היה הכי מדויק ולמה?<br>מה החוזקות והחולשות של כל כלי?<br>האם מצאתם דרך לשפר את השימוש ב-AI כדי לקבל תרגומים טובים יותר?",
      bgColor: "bg-blue-100",
    },
  ],
};

// Define Padlet URLs for each task
const PADLET_URLS: Record<string, { tables6to30: string; tables31to55: string; tables56to80: string }> = {
  "1": {
    tables6to30: "https://padlet.com/opalkirschner/napkin-6-30-ynq8fdnpmvh37j1a",
    tables31to55: "https://padlet.com/opalkirschner/napkin-31-55-hf4bm5duizjpwtlg",
    tables56to80: "https://padlet.com/opalkirschner/napkin-56-80-rglzbzh4fxy2lswi"
  },
  "2": {
    tables6to30: "https://padlet.com/opal20/6-30-z7t104sv5mv33mtx",
    tables31to55: "https://padlet.com/opal20/31-55-1sxawpv6s93ya931",
    tables56to80: "https://padlet.com/opal20/56-80-e6b56fa92bzxklp7"
  },
};

const TASKS: Record<string, { title: string; description: string; fileUrl?: string }> = {
  "1": {
    title: "הצגת השימושים המגוונים של כלי שפה",
    description: "תרגיל להוצאת מידע ממסמכים באמצעות AI",
    fileUrl: "/1st_task.pdf"
  },
  "2": {
    title: "יצירת תמונה קבוצתית",
    description: "תיאור המשימה השנייה",
    fileUrl: "/path-to-file.pdf"
  },
  "3": {
    title: "יצירת ברכה לחג באמצעות אוואטר",
    description: "תיאור המשימה השלישית",
    fileUrl: "/path-to-file.pdf"
  },
  "4": {
    title: "יצירת משחק",
    description: "יצירת משחקים באמצעות פרומפטים מתקדמים",
    fileUrl: "/4th_task.pdf"
  },
  "5": {
    title: "חשיבה ביקורתית",
    description: "תיאור המשימה הרביעית",
    fileUrl: "/path-to-file.pdf"
  },
};

export default function Task() {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isPadletDialogOpen, setIsPadletDialogOpen] = useState(false);
  console.log("Current taskId:", taskId); // Debug log
  
  // Make sure taskId is valid, default to "1" if not
  const validTaskId = taskId && TASKS[taskId] ? taskId : "1";
  
  const { toast } = useToast();
  const currentTask = TASKS[validTaskId];
  const taskInstructions = TASK_INSTRUCTIONS[validTaskId];
  
  // Listen for changes from the InstructionCarousel
  useEffect(() => {
    const handleCardChange = (event: CustomEvent) => {
      setCurrentCardIndex(event.detail.currentSlide);
    };
    
    window.addEventListener('instructionCardChange', handleCardChange as EventListener);
    
    return () => {
      window.removeEventListener('instructionCardChange', handleCardChange as EventListener);
    };
  }, []);
  
  // Determine if we should show the Padlet button
  const shouldShowPadletButton = () => {
    const numTaskId = Number(validTaskId);
    // Only show on tasks 2, 3, 4
    if (numTaskId < 2 || numTaskId > 4) return false;
    
    // Only show on the last card
    return currentCardIndex === taskInstructions.length - 1;
  };
  
  const timelineSteps: TimelineStep[] = [
    { 
      id: 1, 
      title: "עיבוד טקסט\n15 דק", 
      isActive: validTaskId === "1", 
      isCompleted: Number(validTaskId) > 1,
      onClick: () => navigate('/task/1'),
      wholeStepClickable: true
    },
    { 
      id: 2, 
      title: "תמונה קבוצתית\n5 דק", 
      isActive: validTaskId === "2", 
      isCompleted: Number(validTaskId) > 2,
      onClick: () => navigate('/task/2'),
      wholeStepClickable: true
    },
    { 
      id: 3, 
      title: "ברכה לחג\n15 דק", 
      isActive: validTaskId === "3", 
      isCompleted: Number(validTaskId) > 3,
      onClick: () => navigate('/task/3'),
      wholeStepClickable: true
    },
    { 
      id: 4, 
      title: "יצירת משחק\n15 דק", 
      isActive: validTaskId === "4", 
      isCompleted: Number(validTaskId) > 4,
      onClick: () => navigate('/task/4'),
      wholeStepClickable: true
    },
    { 
      id: 5, 
      title: "חשיבה ביקורתית\n5 דק", 
      isActive: validTaskId === "5", 
      isCompleted: Number(validTaskId) > 5,
      onClick: () => navigate('/task/5'),
      wholeStepClickable: true
    },
    { 
      id: 6, 
      title: "המסע לפתרון אתגרים",
      isActive: false, 
      isCompleted: false, 
      onClick: () => navigate('/intro'),
      icon: <WorkIcon />,
      customStyle: true,
      wholeStepClickable: true
    },
  ];

  const handleNextTask = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    const nextTask = Number(validTaskId) + 1;
    if (nextTask <= 5) {
      navigate(`/task/${nextTask}`);
    } else {
      navigate('/intro');
    }
  };

  const handleDownload = (fileUrl: string) => {
    let fileName = 'file.pdf';
    
    // Set appropriate file name based on the task
    if (validTaskId === "1") {
      fileName = 'מדיניות.pdf';
    } else if (validTaskId === "4") {
      fileName = 'קובץ_פרומפט.pdf';
    }
    
    // Use try-catch to handle potential download errors
    try {
      // Create a fetch request to check if the file exists
      fetch(fileUrl)
        .then(response => {
          if (!response.ok) {
            throw new Error(`File not found: ${fileUrl}`);
          }
          return response.blob();
        })
        .then(blob => {
          // Create a URL for the blob
          const url = window.URL.createObjectURL(blob);
          
          // Create a link and trigger download
          const link = document.createElement('a');
          link.href = url;
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          
          // Clean up
          setTimeout(() => {
            window.URL.revokeObjectURL(url);
            document.body.removeChild(link);
          }, 100);
          
          toast({
            title: "הורדת קובץ",
            description: "הקובץ הורד בהצלחה",
            variant: "default",
          });
        })
        .catch(error => {
          console.error("Download failed:", error);
          toast({
            title: "שגיאה בהורדת הקובץ",
            description: "לא ניתן להוריד את הקובץ. בדוק שהקובץ קיים בשרת.",
            variant: "destructive",
          });
        });
    } catch (error) {
      console.error("Download error:", error);
      toast({
        title: "שגיאה בהורדת הקובץ",
        description: "אירעה שגיאה בתהליך ההורדה",
        variant: "destructive",
      });
    }
  };

  const getNextButtonText = () => {
    const numTaskId = Number(validTaskId);
    if (numTaskId >= 5) {
      return "למסע פיצוח האתגרים";
    }
    return "למשימה הבאה";
  };

  const handlePadletRedirect = () => {
    setIsPadletDialogOpen(true);
  };
  
  const navigateToPadlet = (url: string) => {
    window.open(url, '_blank');
    setIsPadletDialogOpen(false);
  };

  // Get task-specific buttons based on the current task
  const getTaskButtons = () => {
    switch (validTaskId) {
      case "1":
        return (
          <>
            {
              currentTask.fileUrl && currentCardIndex >= 1 && (
                <AnimatedButton
                  onClick={() => handleDownload(currentTask.fileUrl!)}
                  size="md" 
                  icon={<FileDown size={20} />}
                >
                  להורדת הקובץ
                </AnimatedButton>
              )
            }
            
            {currentCardIndex >= 1 && (
              <AnimatedButton
                variant="secondary"
                size="md"
                onClick={() => window.open('https://chat.openai.com', '_blank')}
                icon={<ExternalLink size={20} />}
              >
                לצ'אט GPT
              </AnimatedButton>
            )}

            {(currentCardIndex >= 3) && (
              <AnimatedButton
                variant="secondary"
                size="md"
                onClick={() => window.open('https://napkin.ai', '_blank')}
                icon={<ExternalLink size={20} />}
              >
                Napkin AI
              </AnimatedButton>
            )}
          </>
        );
      
      case "2":
        return (
          <>
            {currentCardIndex >= 1 && (
              <>
              <AnimatedButton
                  variant="secondary"
                  size="md"
                  onClick={() => window.open('https://www.remove.bg/', '_blank')}
                  icon={<ExternalLink size={20} />}
                >
                  Remove.bg
                </AnimatedButton>

                <AnimatedButton
                  variant="secondary"
                  size="md"
                  onClick={() => window.open('https://sider.ai/create/image/photo-background-changer', '_blank')}
                  icon={<ExternalLink size={20} />}
                >
                  Sider AI
                </AnimatedButton>
                

              </>
            )}
          </>
        );
      
      case "3":
        return (
          <AnimatedButton
            variant="secondary"
            size="md"
            onClick={() => window.open('https://d-id.com', '_blank')}
            icon={<ExternalLink size={20} />}
          >
            DI-D
          </AnimatedButton>
        );
      
      case "4":
        return (
          <>

            
            <AnimatedButton
              variant="secondary"
              size="md"
              onClick={() => window.open('https://claude.ai/', '_blank')}
              icon={<ExternalLink size={20} />}
            >
              Claude
            </AnimatedButton>
            
            <AnimatedButton
              variant="secondary"
              size="md"
              onClick={() => window.open('https://base44.com/', '_blank')}
              icon={<ExternalLink size={20} />}
            >
              Base44
            </AnimatedButton>

            {
              currentTask.fileUrl && currentCardIndex >= 3 && (
                <AnimatedButton
                  onClick={() => handleDownload(currentTask.fileUrl!)}
                  size="md" 
                  icon={<FileDown size={20} />}
                >
                  להורדת הקובץ
                </AnimatedButton>
              )
            }
          </>
        );
      
      case "5":
        return (
          <>
            {currentCardIndex >= 1 && (
              <>
                <AnimatedButton
                  variant="secondary"
                  size="md"
                  onClick={() => window.open('https://chat.openai.com', '_blank')}
                  icon={<ExternalLink size={20} />}
                >
                  לצ'אט GPT
                </AnimatedButton>
                
                <AnimatedButton
                  variant="secondary"
                  size="md"
                  onClick={() => window.open('https://claude.ai/', '_blank')}
                  icon={<ExternalLink size={20} />}
                >
                  Claude
                </AnimatedButton>

                <AnimatedButton
                  variant="secondary"
                  size="md"
                  onClick={() => window.open('https://gemini.google.com/', '_blank')}
                  icon={<ExternalLink size={20} />}
                >
                  Gemini
                </AnimatedButton>
              </>
            )}
          </>
        );
      
      default:
        return (
          <>
            {currentTask.fileUrl && (
              <AnimatedButton
                onClick={() => handleDownload(currentTask.fileUrl!)}
                size="md" 
                icon={<FileDown size={20} />}
              >
                הורד קבצים
              </AnimatedButton>
            )}
            
            <AnimatedButton
              variant="secondary"
              size="md"
              onClick={() => window.open('https://chat.openai.com', '_blank')}
              icon={<ExternalLink size={20} />}
            >
              לכלי AI
            </AnimatedButton>
          </>
        );
    }
  };

  return (
    <WelcomeBackground
      backgroundColor="#e8f5ff"
      imageOpacity={0.3}
      imageBrightness={140}
    >
      <div className="w-full bg-background/40 backdrop-blur-md py-1 border-b border-primary/10 mb-2">
        <div className="container">
          <div className="flex items-center justify-between">
            <img 
              src="/maarach.png" 
              alt="המערך הדיגיטל הלאומי" 
              className="h-16 w-auto"
            />

            <div className="flex-1 mx-4" style={{ width: '750px', maxWidth: '80%' }}>
              <ProcessTimeline 
                steps={timelineSteps} 
                className="max-w-full" 
              />
            </div>

            <img 
              src="/isra_ractangle.png" 
              alt="ישראל דיגיטלית" 
              className="h-14 w-auto"
            />
          </div>
        </div>
      </div>
      
      <div className="container min-h-screen flex flex-col rtl">
        <div className="px-4">
          <Header 
            title="בצעו כצוות 4-5 משימות! שימו לב, ניתן לדלג בין המשימות!"
            className="py-1 mb-2 mt-1"
            size="md"
          />
          
          <Header 
            title={currentTask.title}
            className="py-1"
            size="sm"
          />
          
          <div className="w-full max-w-5xl mx-auto p-2">
            <h3 className="text-xl font-bold mb-1 text-center">שלבי המשימה</h3>
            <InstructionCarousel 
              cards={taskInstructions} 
              key={`carousel-${validTaskId}`} 
            />
          </div>
          
          <div className="flex justify-center gap-4 -mt-2">
            {getTaskButtons()}
          </div>
          
          <div className="flex flex-col items-center gap-5 mt-5 w-full max-w-md mx-auto">
            {/* Padlet button logic - only for tasks 1 and 2 */}
            {(validTaskId === "2" && currentCardIndex === taskInstructions.length - 1) || 
             (validTaskId === "1" && (currentCardIndex === 4 || currentCardIndex === 5)) ? (
              <AnimatedButton
                onClick={handlePadletRedirect}
                variant="accent"
                size="md"
                icon={<ExternalLink size={20} />}
                className="w-full"
              >
                לפאדלט
              </AnimatedButton>
            ) : null}
            
            {/* Next task button - show on last card for all tasks or specifically card 6 for task 1 */}
            {(validTaskId !== "1" && currentCardIndex === taskInstructions.length - 1) || 
             (validTaskId === "1" && currentCardIndex === 5) ? (
              <AnimatedButton
                onClick={handleNextTask}
                variant="primary"
                size="md"
                icon={<ArrowLeft size={20} />}
                iconPosition="right"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 mb-10"
              >
                {getNextButtonText()}
              </AnimatedButton>
            ) : null}
          </div>
        </div>
      </div>

      {/* Padlet Selection Dialog */}
      <Dialog open={isPadletDialogOpen} onOpenChange={setIsPadletDialogOpen}>
        <DialogContent className="w-auto max-w-2xl h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <div className="flex flex-col items-center w-full">
            <DialogTitle className="text-2xl font-bold my-4 text-center">
              בחירת פאדלט לפי מספר שולחן
            </DialogTitle>
            <div className="flex justify-center gap-4 p-4">
              {/* Table 6-30 Button */}
              <div 
                onClick={() => navigateToPadlet(PADLET_URLS[validTaskId].tables6to30)}
                className={cn(
                  "glass-card w-36 h-36 p-4 flex flex-col items-center justify-center rounded-xl border cursor-pointer",
                  "border-red-400 bg-red-50/80 hover:bg-red-100/80 transition-colors shadow-md"
                )}
              >
                <p className="text-lg font-bold text-center">שולחנות</p>
                <p className="text-lg font-bold">6-30</p>
              </div>
              
              {/* Table 31-55 Button */}
              <div 
                onClick={() => navigateToPadlet(PADLET_URLS[validTaskId].tables31to55)}
                className={cn(
                  "glass-card w-36 h-36 p-4 flex flex-col items-center justify-center rounded-xl border cursor-pointer",
                  "border-red-400 bg-red-50/80 hover:bg-red-100/80 transition-colors shadow-md"
                )}
              >
                <p className="text-lg font-bold text-center">שולחנות</p>
                <p className="text-lg font-bold">31-55</p>
              </div>
              
              {/* Table 56-80 Button */}
              <div 
                onClick={() => navigateToPadlet(PADLET_URLS[validTaskId].tables56to80)}
                className={cn(
                  "glass-card w-36 h-36 p-4 flex flex-col items-center justify-center rounded-xl border cursor-pointer",
                  "border-red-400 bg-red-50/80 hover:bg-red-100/80 transition-colors shadow-md"
                )}
              >
                <p className="text-lg font-bold text-center">שולחנות</p>
                <p className="text-lg font-bold">56-80</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </WelcomeBackground>
  );
}