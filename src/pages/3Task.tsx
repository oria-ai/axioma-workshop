import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp, CheckCircle2, Lightbulb } from "lucide-react";
import Header from "@/components/Header";
import AnimatedButton from "@/components/AnimatedButton";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import InstructionCarousel, { InstructionCard } from "@/components/InstructionCarousel";
import SiteFooter from "@/components/SiteFooter";
import useEmblaCarousel from "embla-carousel-react";

// Helper: convert newlines to <br> for HTML rendering in InstructionCarousel
const newlineToBr = (s: string) =>
  s
    .replace(/\r\n/g, "\n")
    .replace(/\n{2,}/g, "<br><br>")
    .replace(/\n/g, "<br>");

// Per-card action button config placed next to instructions
type ActionColor = 'purple' | 'blue';
type CardAction = {
  type: 'link' | 'download';
  label: string;
  url?: string;        // for type 'link'
  fileUrl?: string;    // for type 'download' (falls back to currentTask.fileUrl if omitted)
  color?: ActionColor; // optional override: 'purple' or 'blue'
};

// Sub-card for numbered instructions
type SubCard = {
  id: number;
  content: string;
  actions?: CardAction[];
};

// Instructions (parsed from tasks-new.csv)
const RAW_TASK_INSTRUCTIONS: Record<string, Array<{ 
  id: number; 
  content?: string; 
  title?: string;
  subCards?: SubCard[];
  bgColor: string; 
  actions?: CardAction[];
}>> = {
  "1": [
    {
      id: 1,
      content: `כדי לאפשר לכם לקבל החלטות ניהוליות מבוססות נתונים ומידע איכותי, תתנסו בעבודה עם כלי בינה מלאכותית שיסייעו לכם לנתח, להשוות ולהפיק תובנות ממסמכים מקצועיים.
תתחילו באיתור מסמכים והשוואת מדיניות, תמשיכו לניתוח מעמיק של תוכן ותובנות, ותסיימו ביצירת תוצר יישומי – הכול כחלק מתהליך קבלת החלטות מושכל ויעיל המבוסס על ניתוח איכותי של מידע.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "חיפוש והשוואת מדיניות שימוש אחראי ב-AI בישראל ובאירופה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `** פיתחו תיקייה על שולחן העבודה שלכם, שתשמש אתכם בכל העבודה עם הממשק.
היכנסו ל-Perplexity`,
          actions: [
            { type: 'link', label: 'Perplexity', url: 'https://www.perplexity.ai/' },
          ],
        },
        {
          id: 2,
          content: "מצאו מסמך מדיניות רשמי ועדכני על שימוש אחראי ב-AI ממדינה באירופה (למשל גרמניה, צרפת, פינלנד או האיחוד האירופי), והורידו אותו לתיקייה",
        },
        {
          id: 3,
          content: "השוו למסמך הישראלי שפורסם על ידי מערך הדיגיטל הלאומי (בקישורי ההכשרה).",
        },
      ],
    },
    {
      id: 3,
      title: "תרגום והשוואת מסמכי מדיניות AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `לאחר איתור המסמך האירופי – בקשו מ-Perplexity לתרגם את עיקריו לעברית (כותרות, עקרונות, המלצות).
דוגמה: "Please summarize and translate the main points of this European AI policy document into Hebrew."`,
          actions: [
            { type: 'link', label: 'Perplexity', url: 'https://www.perplexity.ai/' },
          ],
        },
        {
          id: 2,
          content: "שמרו את התרגום כקובץ PDF בתיקייה שיצרתם.",
        },
        {
          id: 3,
          content: `בצעו השוואה בעזרת Perplexity: דמיון ושוני, עקרונות חוזרים, התייחסויות ייחודיות.
💡 המסמך הישראלי כבר מצורף – את האירופי תאתרו בעצמכם ב-Perplexity.`,
        },
      ],
    },
    {
      id: 4,
      title: "השוואת מדיניות באקסל עם ChatGPT",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "היכנסו ל-ChatGPT.",
          actions: [
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 2,
          content: `העלו את שני המסמכים:
המסמך האירופי (המתורגם שיצרתם).
המסמך הישראלי (מצורף מראש).`,
        },
        {
          id: 3,
          content: "בקשו מ-ChatGPT להכין טבלה שמשווה בין ההמלצות המרכזיות (דמיון והבדלים), בצורה המתאימה לייצוא לאקסל (בפורמט .CSV).",
        },
      ],
    },
    {
      id: 5,
      title: "ניתוח והשוואת מסמכים רלוונטים ליום יום שלכם בעבודה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו שני מסמכים רלוונטיים (מדיניות, דו"ח, נוהל מקצועי, רגולציה).
🔒 השתמשו רק במסמכים ציבוריים או בגרסאות מנוקות.`,
        },
        {
          id: 2,
          content: "העלו את המסמכים לכלי AI (GPT / Claude / Gemini / אחר).",
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: `בקשו מהכלי:
להשוות בין הגישות של שני המסמכים.
לנתח נקודות חוזק וחולשה בכל מסמך.
להפיק תובנות והמלצות ליישום עתידי.`,
        },
        {
          id: 4,
          content: "שמרו את התובנות – הן נדרשות לשלב הבא.",
        },
      ],
    },
    {
      id: 6,
      title: "העמקה ויצירת פודקאסט ב-NotebookLM",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "הדביקו את התובנות ב-NotebookLM.",
          actions: [
            { type: 'link', label: 'NotebookLM', url: 'https://notebooklm.google.com/' },
          ],
        },
        {
          id: 2,
          content: `בקשו העמקה (מגמות, פערים, יישום ציבורי/משרדי).
דוגמה לפנייה אחת מרוכזת:
"נתח/י מגמות ודפוסים מההשוואה, מה ניתן ללמוד מהפערים, וכיצד ליישם את ההמלצות בהקשר ציבורי/משרדי."`,
        },
        {
          id: 3,
          content: `בקשו לנסח תסריט לפודקאסט כתוב שמסכם את העיקר:
המלצות ליישום עתידי
דגשים מהשוואת הגישות
מה חשוב להטמיע בארגון ממשלתי`,
        },
        {
          id: 4,
          content: "לחצו Deep Dive conversation (בצד ימין) כדי לחולל את הפודקאסט.",
        },
        {
          id: 5,
          content: "שמרו את התסריט/הפודקאסט לשיתוף בהמשך.",
        },
      ],
    }],
    "2": [
    {
      id: 1,
      content: `במהלך סדרת המשימות תתנסו בכלי בינה מלאכותית שיאפשרו לכם להפוך מידע ותכנים מקצועיים לתובנות ברורות ולתכנית עבודה מעשית. תגדירו מטרות, תזהו משימות, תנתחו משאבים ותעדפו פעולות – ובסיום תפיקו דוח או מצגת מוכנה שמאפשרת יישום מהיר ומבוסס מידע.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "ניסוח מטרות ויעדים בפשטות",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מכלי ה-AI לעזור לכם לנסח מטרות ויעדים לתוכנית העבודה הבאה, לפי תחום האחריות שלכם.
הזינו נתונים כלליים או מצגות / טיוטות קיימות במידה ויש. אם אין, כתבו: 
- תחום עיסוק היחידה
- סוג התוכנית (שנתית / פרויקט / שיפור ממשקים / הטמעת מערכת ועוד)
- אילוצים עיקריים (כוח אדם, תקציב, רגולציה)
- יעדים כלליים שחשובים לכם (למשל: שיפור שירות, חדשנות, ביצועים)
🧠 טיפ: בקשו גם ניסוחים בסטנדרטים של SMART:
Specific - S: מטרה ברורה וממוקדת, לא כללית או עמומה
Measurable - M: ניתן למדוד הצלחה באופן כמותי או איכותי
Achievable - A: המטרה אפשרית לביצוע, ריאלית
Relevant - R: המטרה רלוונטית לתחום הפעולה או ליעדים הארגוניים
Time-bound - T: תחומה בזמן, עם מועד יעד ברור
דייקו את המטרות והיעדים שיתיאמו תכנית העבודה שלכם`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "זיהוי משימות ואבני דרך עיקריות",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מה-AI להציע עבור כל אחת מהמטרות שהגדרתם קודם:
- משימות מרכזיות לביצוע 
- לוחות זמנים כלליים
- תלויות בין שלבים
🛠 ניתן לבקש שיציג את זה כטבלה או תרשים גאנט בסיסי.`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
      ],
    },
    {
      id: 4,
      title: "ניתוח משאבים ותקציב ראשוני",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `הזינו את המשימות שזיהיתם, ובקשו מה-AI להציע אילו משאבים דרושים לביצוע (כוח אדם, תקציב, ציוד וכו').
לאחר מכן, בקשו לבנות טיוטת תקציב בסיסית – כולל הצעת חלוקה בין סעיפים.
💡 ניתן להוסיף הנחיה שיתחשב במגבלות תקציב (למשל "סך הכל תקציב: 1.5 מיליון ש"ח").`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
      ],
    },
    {
      id: 5,
      title: "סיוע בקבלת החלטות – מה נכנס ומה נדחה?",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מה-AI לנתח אילו משימות הן קריטיות, ואילו ניתן לדחות או לצמצם, בהתאם לשיקולים כמו:
- השפעה גבוהה מול מאמץ
- מגבלות כוח אדם
- חשיבות אסטרטגית
📊בקשו שיבנה טבלת תעדוף (Impact vs. Effort matrix).
בקשו מה-AI לבנות את התוכנית מחדש תחת מגבלות חדשות (למשל: תקציב קוצץ ב-30%, זמן התקצר).
בקשו מה-AI להציע פורמט אקסל לתוכנית העבודה + תקציב`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
      ],
    },
    {
      id: 6,
      title: "סיכום ויצירת מצגת/דוח הנהלה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מכלי ה-AI לנסח דוח מנהלים / טיוטת מצגת שכוללת:
- מטרות
- משימות עיקריות
- תכנון תקציבי
- דגשים ליישום
- אתגרי מפתח
🖼 ניתן לבקש מצגת ב־Google Slides (ב-Gemini) או טקסט מוכן ל־PowerPoint.`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
      ],
    },
  ],
  "3": [
    {
      id: 1,
      content: `במהלך המשימות הקרובות תתנסו בכלי בינה מלאכותית שיאפשרו לכם לחדד ולשפר את יכולות התקשורת הכתובה שלכם. תעברו תהליך מדורג – מהעברת מסר פשוט, דרך התאמת טון לקהל היעד, ועד ניתוח ושיפור תגובות רגישות ומסרים ארגוניים. בסיום, תפיקו מסרים כתובים ברורים, מדויקים ומותאמים, כשה-AI מלווה אתכם בתמיכה יומיומית בניהול ובהעברת מסרים אפקטיבית.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "כתיבת מייל מקצועי ממוקד וברור",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "הגדירו את קהל היעד (עובד, קולגה, מנהל, שותף מקצועי).",
        },
        {
          id: 2,
          content: `בחרו נושא לפנייה (לדוגמה: תזכורת לדו"ח, בקשת לוחות זמנים, עדכון נהלים).`,
        },
        {
          id: 3,
          content: "רשמו בקצרה את הנקודות החשובות (תזכורת, מועד, הקשר, מה נדרש).",
        },
        {
          id: 4,
          content: `בקשו מכלי AI (Claude / Gemini / ChatGPT):
"נסח מייל מקצועי הכולל את הנקודות הבאות…"`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 5,
          content: "השוו בין המייל שכתבתם לבין הנוסח של הכלי – וערכו שינויים במידת הצורך.",
        },
      ],
    },
    {
      id: 3,
      title: "התאמת הטון לקהל היעד",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `מטרה: לתרגל התאמה של טון וסגנון לקהלים או סיטואציות שונות
 - העתיקו את המייל שיצרתם במשימה הקודמת ובקשו מה-AI לנסח אותו מחדש באחד הסגנונות:
יותר מעודד
פחות פורמלי
יותר סמכותי
טון שירותי או ניהולי ברור`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 2,
          content: " - בחרו סגנון שמתאים לאופי הארגון או למקבל ההודעה.",
        },
      ],
    },
    {
      id: 4,
      title: "ניסוח תגובה לטיפול בתלונה / פניית תושב",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "בחרו שירות ציבורי מוכר (לדוגמה: טיפול בתלונה, מענה על סירוב).",
        },
        {
          id: 2,
          content: "דמיינו פנייה תקיפה או מתוסכלת.",
        },
        {
          id: 3,
          content: `בקשו מכלי AI (Claude / Gemini / ChatGPT) לנסח תגובה הכוללת:
- התנצלות על אי הנוחות
= הסבר תמציתי למצב
- הפניה לגורם רלוונטי או קישור להמשך טיפול`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: "עברו על הנוסח ותקנו במידת הצורך לשפה שמתאימה לארגון שלכם.",
        },
      ],
    },
    {
      id: 5,
      title: "ניסוח מסר פנים-ארגוני לצוות או יחידה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "בחרו קהל יעד פנים-ארגוני (צוות, אגף, מנהלים).",
        },
        {
          id: 2,
          content: "הגדירו נושא עדכני (למשל: עבודה מרחוק, ניהול זמן, נהלי פרטיות).",
        },
        {
          id: 3,
          content: "רשמו את הנקודות העיקריות להעברה (מסר קצר, סיבה, תוקף, הנחיות נוספות).",
        },
        {
          id: 4,
          content: `בקשו מכלי AI (Claude / Gemini / ChatGPT):
"נסח מייל ארגוני מקצועי, ברור ולא מתנשא, הכולל את הנקודות הבאות…"`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 5,
          content: "עברו על הנוסח, בצעו התאמות לסגנון הארגוני.",
        },
      ],
    },
    {
      id: 6,
      title: "שיפור מסמך הנחיות או מדיניות – ניסוח מנהיגותי בעזרת AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "בחרו מסמך קיים או טיוטה (הנחיה, מדיניות פנימית, פוסט הנהלה, סיכום פגישה).",
        },
        {
          id: 2,
          content: `הדביקו את הטקסט בכלי AI (Claude / Gemini / ChatGPT) ובקשו:
- ניתוח בהירות ואפקטיביות המסר.
- זיהוי נקודות שעלולות להיות מבלבלות/מאיימות.
- הצעה לניסוח מחדש לפי הקהל והפורמט (הנחיה, מדיניות, תזכיר).`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: `בקשו גרסאות מותאמות לקהלים שונים:
- עובדים חדשים
- צוות מקצועי מנוסה
- שותפים חיצוניים
- כלל הארגון`,
        },
        {
          id: 4,
          content: `השוו בין הגרסה המקורית לגרסה המשופרת ונסחו מסקנה קצרה:
- מה שופר? (בהירות, דיוק, טון, נגישות).`,
        },
      ],
    },
  ],
  "4": [
    {
      id: 1,
      content: `במערך המשימות הקרוב תתנסו בכלי בינה מלאכותית כדי לבחון ולשפר שגרות ניהול קיימות. תזמינו לעצור ולהעריך מה עובד ומה פחות, תבצעו ניתוח, השוואה והתאמה אישית, ותלמדו לנהל ממשקים בצורה יעילה יותר – כל זאת בשילוב כלים חכמים ותכנון ניהולי מבוסס חשיבה עמוקה.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "מיפוי שגרות עבודה קיימות וזיהוי פערים",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "היכנסו לכלי AI (Claude / Gemini / ChatGPT).",
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 2,
          content: "רשמו את שגרות הניהול שלכם (פגישות צוות, 1:1, דוחות, סיכומים, תיאומים וכו').",
        },
        {
          id: 3,
          content: `סמנו ליד כל שגרה:
✅ עובדת היטב
⚠️ מצריכה שיפור
❌ לא אפקטיבית`,
        },
        {
          id: 4,
          content: `בקשו מהכלי לשאול שאלות מיקוד שיעזרו להבין למה חלק מהשגרות לא עובדות (בלי להציע פתרונות).
דוגמה: "הנה רשימת שגרות הניהול שלי. תעזור לי לשאול את עצמי שאלות שיעזרו להבין למה חלק מהן לא עובדות כמו שצריך."`,
        },
        {
          id: 5,
          content: "קבלו 3–5 שאלות חכמות שישמשו אתכם להמשך בחירת השגרות לשיפור.",
        },
      ],
    },
    {
      id: 3,
      title: "בחירת שגרה לשיפור – חשיבה מונחית",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "חזרו לרשימת השגרות מהמיפוי.",
        },
        {
          id: 2,
          content: "בחרו שגרה אחת שדורשת שינוי (לדוגמה: תיאום יומי, פתיחת יום, סיכום שבועי).",
        },
        {
          id: 3,
          content: `תארו אותה לכלי AI (Claude / Gemini / ChatGPT) עם הקשיים בה, ובקשו: "אל תציע לי פתרונות עדיין. עזור לי להבין מה צריך לבדוק, לשאול או לאבחן כדי לשפר את השגרה הזו."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: "קבלו שאלות מיקוד / כיווני חשיבה → נסחו בעצמכם אפשרות ראשונית לשדרוג השגרה.",
        },
        {
          id: 5,
          content: "חזרו על התהליך עם שני כלים שונים (למשל ChatGPT ו-Gemini) כדי לגוון נקודות מבט.",
        },
      ],
    },
    {
      id: 4,
      title: "יצירת פורמט לפגישות 1:1 עם עובדים",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "חשבו על סוג הפגישות שאתם מקיימים (עם מי? באיזו תדירות? מה חסר בהן?).",
        },
        {
          id: 2,
          content: `הזינו לכלי AI (Claude / Gemini / ChatGPT) מידע רלוונטי:
- עובדים חדשים או ותיקים
- נושאים שנוטים "לברוח" מהפגישה (משוב, תמיכה, עומסים)`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: `בקשו פורמט קבוע לפגישת 1:1 שמותאם למידע שלכם.
דוגמה: "אני מקיימת פגישות 1:1 עם כל עובד פעם בשבועיים, אבל זה נמשך יותר מדי זמן ובלי תכלית. תציע לי פורמט פשוט של 20 דקות עם מבנה קבוע."`,
        },
        {
          id: 4,
          content: "קבלו פורמט מובנה → התאימו אותו לצרכים שלכם.",
        },
      ],
    },
    {
      id: 5,
      title: "בניית שגרת ניהול מותאמת אישית לפי צורך משתנה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו צורך ניהולי בולט מהשבועות האחרונים:
⏱️ ייעול זמן
🧭 חשיבה אסטרטגית
🤲 האצלת משימות
⚡ קבלת החלטות בזמן`,
        },
        {
          id: 2,
          content: `הזינו לכלי AI (Claude / Gemini / ChatGPT) את הצורך ובקשו שגרה שבועית קצרה (10–20 דקות) שמתאימה לו.
דוגמה: "אני מרגישה שאני עונה לאנשים כל השבוע בלי לתעדף. תעזור לי לבנות שגרת ניהול שבועית שתעזור לי להבין מה לעצור ומה להעביר לאחרים."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: "נסו את השגרה שבוע אחד.",
        },
        {
          id: 4,
          content: "כתבו תובנה מסכמת: מה עבד? מה נתקע?",
        },
      ],
    },
    {
      id: 6,
      title: "עיצוב שגרה לניהול ממשקי עבודה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "תארו מול אילו ממשקים אתם עובדים (יחידות, ספקים, שותפים) + תדירות התיאום.",
        },
        {
          id: 2,
          content: `ציינו מה נוטה "ליפול בין הכיסאות".`,
        },
        {
          id: 3,
          content: `בקשו מה-AI (Claude / Gemini / ChatGPT) לבנות שגרה קבועה הכוללת:
📅 פורמט לפגישת תיאום תקופתית
✅ מעקב סטטוס משימות/החלטות
📌 סיכום עם חלוקת אחריות ברורה`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: `קבלו את ההצעה → התאימו אותה למציאות הארגונית שלכם.
דוגמה להנחיה:
"אני עובדת עם צוות פיתוח טכנולוגי על פרויקט משותף, אבל אין שגרה ברורה של תיאום. תבנה לי שגרה קבועה של תיאום דו-שבועי שתשמור על תנועה רציפה."`,
        },
      ],
    },
  ],
  "5": [
    {
      id: 1,
      content: `במהלך סדרת המשימות תתנסו בכלי בינה מלאכותית כדי לשפר את ניהול המשאבים האנושיים שלכם – מהערכת מועמדים ועד פיתוח עובדים ושיחות משוב. תלמדו לנתח קורות חיים, לבנות חוויות קליטה מותאמות, ליצור תכניות חניכה אישיות ולתכנן שיחות משוב והערכה תקופתית. בסיום, תפיקו תבניות, תכניות ונוסחי שיחות ברורים ומותאמים, כשה-AI מלווה אתכם בתמיכה יומיומית בהחלטות ניהוליות וביישום מיידי.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "ניתוח קורות חיים והכנה לראיונות בעזרת AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו משרה אמיתית או פיקטיבית. תארו בקצרה:
- תחומי אחריות
- דרישות מרכזיות (ניסיון, כישורים, השכלה)`,
        },
        {
          id: 2,
          content: "העלו 2–3 קורות חיים (אמיתיים או בדויים).",
        },
        {
          id: 3,
          content: `בקשו מה-AI:
🔎 ניתוח התאמה של כל מועמד לדרישות
➕ יתרונות / ➖ פערים / ❓ סימני שאלה
📊 סיכום השוואתי קצר בין המועמדים
דוגמה: "הנה תיאור תפקיד + קורות חיים של שלושה מועמדים. תנתח מי הכי מתאים, מהם היתרונות והחסרונות של כל אחד, ואיפה יש פערים."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: `בקשו מה-AI להציע שאלות לראיון:
- לבדיקת כישורים חלשים/לא מפורטים
- להתאמה לסגנון עבודה/צוות
- למוטיבציה והתאמה תרבותית
דוגמה: "תציע לי 5 שאלות לראיון עם מועמד X, שמתאימות לפערים שזיהית בקורות החיים שלו מול הדרישות."`,
        },
        {
          id: 5,
          content: `סיימו בכתיבת תובנה אישית:
- מה עזר לי בתהליך הסינון?
- איך הכלי תמך בשיקול הדעת שלי כמנהל/ת?`,
        },
      ],
    },
    {
      id: 3,
      title: "קליטת עובד חדש – בניית חוויית Onboarding מותאמת",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "תארו בקצרה את התפקיד: שם, תחומי אחריות, מבנה הצוות, אתגרים פוטנציאליים.",
        },
        {
          id: 2,
          content: `פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו תחילה שאלות מיקוד (לא פתרונות): "אני רוצה לבנות תהליך קליטה לעובד חדש בתפקיד X. אל תציע פתרונות עדיין – תעזור לי לחשוב אילו שאלות אני צריך לשאול את עצמי כדי לוודא שהתהליך יתאים לצוות ולתפקיד."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: `ענו על השאלות → בקשו מה-AI תכנית קליטה מותאמת שכוללת:
📅 לו"ז שבוע ראשון
📚 משימות למידה מדורגות
📧 מייל קבלת פנים
👥 מפגש חניכה עם המנהל
🤝 פעילות היכרות עם הצוות
📝 שאלון רפלקציה לסוף השבוע הראשון`,
        },
        {
          id: 4,
          content: `שפרו רכיב אחד לפחות בעזרת prompting ממוקד: 
- "תשפר את הלו"ז כך שיתאים לעובד עם ניסיון קודם בתחום."
- "תשנה את ניסוח המייל שיהיה פחות פורמלי ויותר מזמין."`,
        },
      ],
    },
    {
      id: 4,
      title: "חניכה והכשרה בעזרת AI – בניית תהליך פיתוח מותאם",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "בחרו עובד שזקוק לחניכה (חדש, עם תחום אחריות חדש, או ותיק שצריך חיזוק).",
        },
        {
          id: 2,
          content: `נסחו בקצרה את ההקשר והצורך:
- מה התפקיד?
- איזה תחום ידע/מיומנות דורש חניכה?
- מה רמת הניסיון או הידע?
- אילו אתגרים צפויים?`,
        },
        {
          id: 3,
          content: `פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו:
"אל תציע פתרון עדיין – שאל אותי שאלות שיעזרו להבין מה לכלול בתהליך החניכה. חשוב לי להבין גם את רמת הידע, הסביבה והעדפות הלמידה."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: "ענו על השאלות או ספקו מידע נוסף לפי ההכוונה.",
        },
        {
          id: 5,
          content: `בקשו מה-AI לבנות תהליך חניכה מותאם הכולל:
📅 חלוקה לפי שבועות/נושאים
📝 משימות תרגול
👥 נקודות בקרה עם מנהל/חונך
🎯 תוצרים צפויים או מדדים
🗣️ תסריט לפגישה ראשונה (פתיח, ציפיות, שאלות)
📑 שאלון הבנה
💭 שאלון רפלקציה לעובד`,
        },
        {
          id: 6,
          content: `שפרו לפחות רכיב אחד בעזרת prompt ממוקד, לדוגמה:
- "תתאים את התוכנית לעובד שמעדיף למידה עצמאית."
- "פשט את שפת השאלון כך שתתאים לעובד בלי רקע מקצועי."`,
        },
      ],
    },
    {
      id: 5,
      title: "תכנון והעברת שיחת משוב אישית בעזרת AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו עובד (אמיתי או פיקטיבי) ותארו בקצרה:
- שם ותפקיד
- תחומי אחריות
- חוזקות בולטות
- אתגרים / נקודות לשיפור
- סיבה לקיום השיחה (אירוע, מגמה, תקרית וכו')`,
        },
        {
          id: 2,
          content: `הוסיפו הקשר ניהולי:
- חד־פעמית או חלק משגרה?
- יש פורמט קבוע בארגון?
- תדירות מקובלת?`,
        },
        {
          id: 3,
          content: `פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו:
"אני מתכננת שיחת משוב עם עובד. אל תציע ניסוחים עדיין – תעזור לי לחשוב אילו שאלות כדאי לי לשאול את עצמי כדי לדייק את המסר, האווירה והכוונה של השיחה."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 4,
          content: `לאחר שהגדרתם מטרות → בקשו מה-AI:
✍️ פתיח רגיש ומקצועי
📌 עיקרי מסרים (חיזוקים + שיפור)
❓ שאלות פתוחות לשיח דו-כיווני
🗣️ משפטים לניהול שיחה טעונה/רגישה
🎯 תכנית פעולה קטנה לסיום`,
        },
        {
          id: 5,
          content: `שפרו את הנוסח לפי הצורך:
- גרסה לעובד ותיק / חדש
- טון ישיר / עדין יותר
- התאמה לעובד שנוטה להתגונן`,
        },
      ],
    },
    {
      id: 6,
      title: "בניית שיחת הערכה תקופתית בעזרת AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו עובד (אמיתי או פיקטיבי) והגדירו:
- תפקיד
- רמת התפקיד (זוטר / ביניים / ניהולי)
- תדירות השיחה (שנתית / חצי-שנתית וכו')
- האם פורמלית לפי מדיניות או יוזמתכם`,
        },
        {
          id: 2,
          content: `פנו ל-AI (ChatGPT / Claude / Gemini) ובקשו לבנות תבנית לשיחה הכוללת:
✍️ פתיח קצר
📊 סקירת ביצועים ויעדים
❓ שאלות רפלקציה לעובד
🌱 תחומי צמיחה והתפתחות
🎯 תכנית פעולה להמשך
🔄 אופציה לשילוב משוב 360°`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
          ],
        },
        {
          id: 3,
          content: "בקשו גם דגשים לסטינג מוצלח: מקום, זמן, הכנה מראש, הקשבה, פתיחה שמזמינה שיח אמפתי.",
        },
        {
          id: 4,
          content: `בחנו את התבנית ובקשו התאמות לפי הצורך:
- עובד ותיק מול חדש
- טון ישיר מול עדין
- התאמה לתפקיד טכנולוגי / אדמיניסטרטיבי / שירותי`,
        },
        {
          id: 5,
          content: `סיימו בכתיבת מסקנה אישית:
- מה עזר לי הכלי לנסח או לדייק?
- מה אאמץ לשיחות הבאות?`,
        },
      ],
    },
  ],
};

// Derived: what the carousel actually consumes (preserve structure and convert newlines)
const TASK_INSTRUCTIONS: Record<string, InstructionCard[]> = Object.fromEntries(
  Object.entries(RAW_TASK_INSTRUCTIONS).map(([key, arr]) => [
    key,
    arr.map(card => {
      if (card.subCards) {
        // Card with subCards - process each subCard content
        return {
          ...card,
          subCards: card.subCards.map(subCard => ({
            ...subCard,
            content: newlineToBr(subCard.content)
          }))
        };
      } else {
        // Regular card with content only
        return {
          ...card,
          content: card.content ? newlineToBr(card.content) : undefined
        };
      }
    }),
  ])
);

// (Removed) Padlet URLs and related button code

const TASKS: Record<string, { title: string; description: string; fileUrl?: string }> = {
  "1": {
    title: "איתור מסמכים השוואה ביניהם",
    description: "ניתוח השוואתי",
    fileUrl: "/1st_task.pdf"
  },
  "2": {
    title: "תכנון ותעדוף תכניות עבודה",
    description: "תכניות עבודה ותקציב",
    fileUrl: "/path-to-file.pdf"
  },
  "3": {
    title: "שיפור תקשורת כתובה",
    description: "תקשורת כתובה",
    fileUrl: "/path-to-file.pdf"
  },
  "4": {
    title: "ניהול יעיל של שגרות עבודה",
    description: "שגרות עבודה",
    fileUrl: "/4th_task.pdf"
  },
  "5": {
    title: "חוויית עובד: מיון, קליטה ומשוב",
    description: "מיומנויות ניהול",
    fileUrl: "/path-to-file.pdf"
  },
};

export default function Task() {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [expandedTask, setExpandedTask] = useState<string>("");
  const [emblaApi, setEmblaApi] = useState<ReturnType<typeof useEmblaCarousel>[1]>(undefined);
  const [showIntro, setShowIntro] = useState(true);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    // Load completed tasks from localStorage
    const saved = localStorage.getItem('completedTasks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  
  console.log("Current taskId:", taskId); // Debug log
  
  // Make sure taskId is valid, default to "1" if not
  const validTaskId = taskId && TASKS[taskId] ? taskId : "1";
  
  const { toast } = useToast();
  const currentTask = TASKS[validTaskId];
  const taskInstructions = TASK_INSTRUCTIONS[validTaskId];
  
  // Reset intro screen when task changes
  useEffect(() => {
    setShowIntro(true);
    setCurrentCardIndex(0);
  }, [validTaskId]);
  
  // Expand current task by default
  useEffect(() => {
    setExpandedTask(validTaskId);
  }, [validTaskId]);
  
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
  
  // Save completed tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('completedTasks', JSON.stringify(Array.from(completedTasks)));
  }, [completedTasks]);

  const handleNextTask = () => {
    // Mark current task as completed when clicking next on the last page
    setCompletedTasks(prev => new Set(prev).add(validTaskId));
    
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

  // (Removed) Padlet dialog open/close and navigation handlers
  // (Removed) getTaskButtons - buttons are now inside mini-cards

  const handleTaskHeaderClick = (taskId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setExpandedTask(expandedTask === taskId ? '' : taskId);
  };

  const handleTaskSelect = (taskId: string) => {
    navigate(`/task/${taskId}`);
  };

  // Get intro content and split it
  const getIntroContent = () => {
    const firstCard = RAW_TASK_INSTRUCTIONS[validTaskId][0];
    if (!firstCard || !firstCard.content) return { part1: '', part2: '' };
    
    const content = firstCard.content;
    
    // Define split points - last words before the blue card for each task
    const splitMarkers: Record<string, string> = {
      "1": "ממסמכים מקצועיים.",
      "2": "עבודה מעשית.",
      "3": "התקשורת הכתובה שלכם.",
      "4": "שגרות ניהול קיימות.",
      "5": "ושיחות משוב."
    };
    
    const marker = splitMarkers[validTaskId];
    if (marker) {
      const splitIndex = content.indexOf(marker);
      if (splitIndex !== -1) {
        const endOfMarker = splitIndex + marker.length;
        return {
          part1: content.substring(0, endOfMarker).trim(),
          part2: content.substring(endOfMarker).trim()
        };
      }
    }
    
    // Fallback: split roughly in half if marker not found
    const midPoint = Math.floor(content.length / 2);
    return {
      part1: content.substring(0, midPoint).trim(),
      part2: content.substring(midPoint).trim()
    };
  };

  // Get carousel cards (excluding first intro card)
  const carouselCards = taskInstructions.slice(1);

  return (
    <div 
      className="min-h-screen relative" 
      dir="rtl"
    >
      {/* Background image - full opacity on intro (100%), reduced on carousel (25%) */}
      <div 
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-300 ${showIntro ? 'opacity-100' : 'opacity-75'}`}
        style={{ backgroundImage: "url('/task.png')" }}
      />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="relative flex items-center justify-center">
            <h1 className="text-2xl font-bold text-gray-700">
              {validTaskId === "1" ? "חלק ראשון - " : 
               validTaskId === "2" ? "חלק שני - " :
               validTaskId === "3" ? "חלק שלישי - " :
               validTaskId === "4" ? "חלק רביעי - " :
               validTaskId === "5" ? "חלק חמישי - " : ""}{currentTask.title}
            </h1>
            <div className="absolute right-0 flex items-center gap-4">
              <img 
                src="/maarach.png" 
                alt="המערך הדיגיטל הלאומי" 
                className="h-12 w-auto"
              />
              <div className="h-8 w-px bg-gray-300" /> {/* Vertical line separator */}
              <img 
                src="/isra_ractangle.png" 
                alt="ישראל דיגיטלית" 
                className="h-12 w-auto"
              />
            </div>
          </div>
        </header>

        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
        {/* Sidebar */}
        <div className="w-72 bg-white/95 backdrop-blur-sm border-l border-gray-200 p-3 shadow-lg flex-shrink-0 overflow-y-auto max-h-[calc(100vh-5.5rem)] rounded-bl-3xl h-fit">
          <div className="space-y-3">
            {/* Tasks List */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">התנסות במשימות משולחן העבודה</h4>
              {Object.entries(TASKS).map(([id, task]) => {
                const isActive = validTaskId === id;
                const isCompleted = completedTasks.has(id);
                
                return (
                  <div key={id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-2.5 h-auto rounded-xl hover:bg-gray-50 transition-all duration-300"
                      onClick={(event) => handleTaskHeaderClick(id, event)}
                    >
                      <div className="text-right flex-1">
                        <div className={`text-xs font-semibold ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>
                          {task.title}
                        </div>
                        {isCompleted && (
                          <div className="flex items-center gap-1 mt-0.5">
                            <CheckCircle2 className="h-3 w-3 text-green-500" />
                          </div>
                        )}
                      </div>
                      <div className="bg-gray-100 rounded-lg p-1">
                        {expandedTask === id ? 
                          <ChevronUp className="h-3 w-3 text-gray-600" /> : 
                          <ChevronDown className="h-3 w-3 text-gray-600" />
                        }
                      </div>
                    </Button>
                    
                    {expandedTask === id && (
                      <div className="px-2.5 pb-2.5">
                        <Button
                          variant="ghost"
                          className={`w-full p-2 h-auto text-xs rounded-lg transition-all duration-300 ${
                            isActive 
                              ? 'text-white shadow-sm hover:text-white' 
                              : 'hover:bg-gray-100 hover:text-gray-700'
                          }`}
                          style={isActive ? { backgroundColor: '#27A9E1' } : {}}
                          onClick={() => handleTaskSelect(id)}
                        >
                          <span>{isActive ? 'בביצוע כעת' : 'כנסו למשימות'}</span>
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            {/* Workshop Button */}
            <div className="pt-2 border-t border-gray-200">
              <Button
                variant="ghost"
                className="w-full p-2.5 h-auto rounded-xl text-white shadow-md transition-all duration-300"
                style={{ backgroundColor: '#27A9E1' }}
                onClick={() => navigate('/intro')}
              >
                <div className="text-center">
                  <div className="font-semibold text-xs leading-tight">
                    פתרון אתגרים ארגוניים
                  </div>
                  <div className="font-semibold text-xs leading-tight">
                    באמצעות בינה מלאכותית
                  </div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      
          {/* Main Content */}
          <div className="flex-1 p-6 overflow-x-hidden">
            {showIntro ? (
              /* Intro Screen */
              <div className="px-4 max-w-6xl ml-auto mr-6">
                {(() => {
                  const { part1, part2 } = getIntroContent();
                  return (
                    <div className="space-y-6 max-w-3xl ml-auto">
                      {/* Part 1: Plain text */}
                      <div className="text-right">
                        <p className="text-2xl text-white font-medium leading-relaxed whitespace-pre-wrap">
                          {part1}
                        </p>
                      </div>

                      {/* Part 2: Blue card with icon */}
                      <Card className="border-none shadow-lg rounded-3xl" style={{ background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)' }}>
                        <CardContent className="p-8">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="bg-white rounded-full p-3 flex-shrink-0">
                              <Lightbulb className="h-6 w-6" style={{ color: '#5857E1' }} />
                            </div>
                            <h3 className="text-2xl font-bold text-white text-right">
                              מה תעשו במשימות?
                            </h3>
                          </div>
                          <p className="text-white text-right text-xl leading-relaxed whitespace-pre-wrap">
                            {part2}
                          </p>
                        </CardContent>
                      </Card>

                      {/* Forward Button */}
                      <div className="flex justify-center mt-8">
                        <Button
                          onClick={() => setShowIntro(false)}
                          className="bg-white text-black hover:bg-gray-100 rounded-xl px-8 py-6 text-xl font-medium shadow-md transition-all hover:scale-105"
                        >
                          קדימה, בואו נתקדם
                        </Button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* Carousel Section */
              <>
                <div className="px-4 max-w-6xl mx-auto">
                  <InstructionCarousel 
                    cards={carouselCards}
                    emblaApiRef={setEmblaApi}
                    onSlideChange={setCurrentCardIndex}
                    onDownload={handleDownload}
                    currentTaskFileUrl={currentTask.fileUrl}
                    showNavigation={true}
                    key={`carousel-${validTaskId}`}
                  />
                </div>
                
                {/* Next Task Button */}
                <div className="flex flex-col items-center gap-4 mt-6 w-full max-w-md mx-auto px-4">
                  {/* Next task button - show on last card */}
                  {currentCardIndex === carouselCards.length - 1 ? (
                    <AnimatedButton
                      onClick={handleNextTask}
                      variant="primary"
                      size="md"
                      icon={<ArrowLeft size={20} />}
                      iconPosition="right"
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    >
                      {getNextButtonText()}
                    </AnimatedButton>
                  ) : null}
                </div>
              </>
            )}
          </div>
        </div>
        
        <SiteFooter />
      </div>
    </div>
  );
}