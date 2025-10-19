import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FileDown, ExternalLink, ArrowLeft, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import AnimatedButton from "@/components/AnimatedButton";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import InstructionCarousel, { InstructionCard } from "@/components/InstructionCarousel";
import SiteFooter from "@/components/SiteFooter";

// Helper: convert newlines to <br> for HTML rendering in InstructionCarousel
const newlineToBr = (s: string) =>
  s
    .replace(/\r\n/g, "\n")
    .replace(/\n{2,}/g, "<br><br>")
    .replace(/\n/g, "<br>");

// Centralized styles for per-card action buttons (single source of truth)
type ActionColor = 'purple' | 'blue';
const ACTION_BUTTON_COLOR_CLASSES: Record<ActionColor, string> = {
  purple: 'bg-purple-600 hover:bg-purple-700 text-white',
  blue: 'bg-blue-600 hover:bg-blue-700 text-white',
};

// Per-card action button config placed next to instructions
type CardAction = {
  type: 'link' | 'download';
  label: string;
  url?: string;        // for type 'link'
  fileUrl?: string;    // for type 'download' (falls back to currentTask.fileUrl if omitted)
  color?: ActionColor; // optional override: 'purple' or 'blue'
};

// Instructions (editable as normal multiline strings)
const RAW_TASK_INSTRUCTIONS: Record<string, Array<{ id: number; content: string; bgColor: string; actions?: CardAction[] }>> = {
  "1": [
    {
      id: 1,
      content: `במשימות הבאות תתנסו בכלים ניהוליים בעבודה עם מסמכים ונתונים: תנתחו, תשוו, ותפיקו תובנות מעמיקות תוך שימוש בכלי שפה מבוססי AI. תתחילו בזיהוי פערים, גישות ונקודות מפתח ממסמכים מקצועיים, ותמשיכו להעמקת ההבנה והפקת מסקנות  – הכול כחלק מתהליך קבלת החלטות ניהוליות מושכלות המבוסס על מידע וניתוח איכותי.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: `<b>חיפוש והשוואת מדיניות שימוש אחראי ב-AI בישראל ובאירופה</b>
1. היכנסו ל-Perplexity
2. מצאו מסמך מדיניות רשמי ועדכני על שימוש אחראי ב-AI ממדינה באירופה (למשל גרמניה, צרפת, פינלנד או האיחוד האירופי).
3. השוו למסמך הישראלי שפורסם על ידי מערך הדיגיטל הלאומי (בקישורי ההכשרה).


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Perplexity', url: 'https://www.perplexity.ai/' },
      ],
    },
    {
      id: 3,
      content: `<b>תרגום והשוואת מסמכי מדיניות AI</b>
1. לאחר איתור המסמך האירופי – בקשו מ-Perplexity לתרגם את עיקריו לעברית (כותרות, עקרונות, המלצות).
דוגמה: "Please summarize and translate the main points of this European AI policy document into Hebrew."
2. שמרו את התרגום כקובץ להצגה/שיתוף.
3. בצעו השוואה בעזרת Perplexity: דמיון ושוני, עקרונות חוזרים, התייחסויות ייחודיות.
💡 המסמך הישראלי כבר מצורף – את האירופי תאתרו בעצמכם ב-Perplexity.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Perplexity', url: 'https://www.perplexity.ai/' },
      ],
    },
    {
      id: 4,
      content: `<b>השוואת מדיניות באקסל עם ChatGPT</b>
1. היכנסו ל-ChatGPT.
2. העלו את שני המסמכים:
המסמך האירופי (מתורגם).
המסמך הישראלי (מצורף מראש).
3. בקשו מ-ChatGPT להכין טבלה שמשווה בין ההמלצות המרכזיות (דמיון והבדלים), בצורה המתאימה לייצוא לאקסל.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 5,
      content: `<b>ניתוח והשוואת מסמכים</b>
1. בחרו שני מסמכים רלוונטיים (מדיניות, דו"ח, נוהל מקצועי, רגולציה).
🔒 השתמשו רק במסמכים ציבוריים או בגרסאות מנוקות.
2. העלו את המסמכים לכלי AI (GPT / Claude / Gemini / אחר).
3. בקשו מהכלי:
להשוות בין הגישות של שני המסמכים.
לנתח נקודות חוזק וחולשה בכל מסמך.
להפיק תובנות והמלצות ליישום עתידי.
4. שמרו את התובנות – הן נדרשות לשלב הבא.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 6,
      content: `<b>העמקה ויצירת פודקאסט ב-NotebookLM</b>
1. הדביקו את התובנות ב-NotebookLM.
2. בקשו העמקה (מגמות, פערים, יישום ציבורי/משרדי).
דוגמה לפנייה אחת מרוכזת:
"נתח/י מגמות ודפוסים מההשוואה, מה ניתן ללמוד מהפערים, וכיצד ליישם את ההמלצות בהקשר ציבורי/משרדי."
3. בקשו לנסח תסריט לפודקאסט כתוב שמסכם את העיקר:
המלצות ליישום עתידי
דגשים מהשוואת הגישות
מה חשוב להטמיע בארגון ממשלתי
3. לחצו Deep Dive conversation (בצד ימין) כדי לחולל את הפודקאסט.
4. שמרו את התסריט/הפודקאסט לשיתוף בהמשך.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'NotebookLM', url: 'https://notebooklm.google.com/' },
      ],
    }],
    "2": [
    {
      id: 1,
      content: `במסגרת סדרת המשימות תתנסו בשימוש בכלי AI ככלי תומך בקבלת החלטות ניהוליות שוטפות – ובפרט בתהליך בניית תכנית עבודה ותקציב. תעברו תהליך מדורג, שיסייע לכם לחדד מטרות, לתרגם אותן למשימות, לאמוד משאבים ולבצע תיעדוף – עד ליצירת תוצר יישומי שניתן להציג או להוציא לפועל.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: `<b>ניסוח מטרות ויעדים בפשטות</b>
בקשו מכלי ה-AI לעזור לכם לנסח מטרות ויעדים לתוכנית העבודה הבאה, לפי תחום האחריות שלכם.
הזינו נתונים כלליים או מצגות / טיוטות קיימות במידה ויש: 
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
דייקו את המטרות והיעדים שיתיאמו תכנית העבודה שלכם


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 3,
      content: `<b>זיהוי משימות ואבני דרך עיקריות</b>
בקשו מה-AI להציע עבור כל אחת מהמטרות שהגדרתם קודם:
- משימות מרכזיות לביצוע
- לוחות זמנים כלליים
- תלויות בין שלבים
🛠 ניתן לבקש שיציג את זה כטבלה או תרשים גאנט בסיסי.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 4,
      content: `<b>ניתוח משאבים ותקציב ראשוני</b>
הזינו את המשימות שזיהיתם, ובקשו מה-AI להציע אילו משאבים דרושים לביצוע (כוח אדם, תקציב, ציוד וכו').
לאחר מכן, בקשו לבנות טיוטת תקציב בסיסית – כולל הצעת חלוקה בין סעיפים.
💡 ניתן להוסיף הנחיה שיתחשב במגבלות תקציב (למשל "סך הכל תקציב: 1.5 מיליון ש"ח").


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 5,
      content: `<b>סיוע בקבלת החלטות – מה נכנס ומה נדחה?</b>
בקשו מה-AI לנתח אילו משימות הן קריטיות, ואילו ניתן לדחות או לצמצם, בהתאם לשיקולים כמו:
- השפעה גבוהה מול מאמץ
- מגבלות כוח אדם
- חשיבות אסטרטגית
📊בקשו שיבנה טבלת תעדוף (Impact vs. Effort matrix).
בקשו מה-AI לבנות את התוכנית מחדש תחת מגבלות חדשות (למשל: תקציב קוצץ ב-30%, זמן התקצר).
בקשו מה-AI להציע פורמט אקסל לתוכנית העבודה + תקציב


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 6,
      content: `<b>סיכום ויצירת מצגת/דוח הנהלה</b>
בקשו מכלי ה-AI לנסח דוח מנהלים / טיוטת מצגת שכוללת:
- מטרות
- משימות עיקריות
- תכנון תקציבי
- דגשים ליישום
- אתגרי מפתח
🖼 ניתן לבקש מצגת ב־Google Slides (ב-Gemini) או טקסט מוכן ל־PowerPoint.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
  ],
  "3": [
    {
      id: 1,
      content: `במסגרת המשימות הקרובות תתנסו בשימוש בכלי AI כדי לחדד ולשפר את יכולות התקשורת הכתובה שלכם – כמנהלים המתמודדים עם קהלים מגוונים וסיטואציות מורכבות. תעברו תהליך מדורג: החל מהעברת מסר פשוט, דרך התאמת טון לקהל, ועד ניתוח ושיפור של תגובות רגישות ומסרים ארגוניים. המטרה היא לא רק לכתוב "נכון", אלא גם לכתוב ברור, מדויק ומותאם – ולגייס את הבינה המלאכותית כדי לתמוך בכך ביום-יום הניהולי.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: `<b>כתיבת מייל מקצועי ממוקד וברור</b>
1. הגדירו את קהל היעד (עובד, קולגה, מנהל, שותף מקצועי).
2. בחרו נושא לפנייה (לדוגמה: תזכורת לדו"ח, בקשת לוחות זמנים, עדכון נהלים).
3. רשמו בקצרה את הנקודות החשובות (תזכורת, מועד, הקשר, מה נדרש).
4. בקשו מכלי AI (Claude / Gemini / ChatGPT):
"נסח מייל מקצועי הכולל את הנקודות הבאות…"
5. השוו בין המייל שכתבתם לבין הנוסח של הכלי – וערכו שינויים במידת הצורך.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 3,
      content: `<b>התאמת הטון לקהל היעד</b>
מטרה: לתרגל התאמה של טון וסגנון לקהלים או סיטואציות שונות
 - העתיקו את המייל שיצרתם במשימה הקודמת ובקשו מה-AI לנסח אותו מחדש באחד הסגנונות:
יותר מעודד
פחות פורמלי
יותר סמכותי
טון שירותי או ניהולי ברור
 - בחרו סגנון שמתאים לאופי הארגון או למקבל ההודעה.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 4,
      content: `<b>ניסוח תגובה לטיפול בתלונה / פניית תושב</b> 
1. בחרו שירות ציבורי מוכר (לדוגמה: טיפול בתלונה, מענה על סירוב).
2. דמיינו פנייה תקיפה או מתוסכלת.
3. בקשו מכלי AI (Claude / Gemini / ChatGPT) לנסח תגובה הכוללת:
- התנצלות על אי הנוחות
= הסבר תמציתי למצב
- הפניה לגורם רלוונטי או קישור להמשך טיפול
4. עברו על הנוסח ותקנו במידת הצורך לשפה שמתאימה לארגון שלכם.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 5,
      content: `<b>ניסוח מסר פנים-ארגוני לצוות או יחידה</b>
1. בחרו קהל יעד פנים-ארגוני (צוות, אגף, מנהלים).
2. הגדירו נושא עדכני (למשל: עבודה מרחוק, ניהול זמן, נהלי פרטיות).
3. רשמו את הנקודות העיקריות להעברה (מסר קצר, סיבה, תוקף, הנחיות נוספות).
4. בקשו מכלי AI (Claude / Gemini / ChatGPT):
"נסח מייל ארגוני מקצועי, ברור ולא מתנשא, הכולל את הנקודות הבאות…"
5. עברו על הנוסח, בצעו התאמות לסגנון הארגוני.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 6,
      content: `<b>שיפור מסמך הנחיות או מדיניות – ניסוח מנהיגותי בעזרת AI</b>
1. בחרו מסמך קיים או טיוטה (הנחיה, מדיניות פנימית, פוסט הנהלה, סיכום פגישה).
2. הדביקו את הטקסט בכלי AI (Claude / Gemini / ChatGPT) ובקשו:
- ניתוח בהירות ואפקטיביות המסר.
- זיהוי נקודות שעלולות להיות מבלבלות/מאיימות.
- הצעה לניסוח מחדש לפי הקהל והפורמט (הנחיה, מדיניות, תזכיר).
3. בקשו גרסאות מותאמות לקהלים שונים:
- עובדים חדשים
- צוות מקצועי מנוסה
- שותפים חיצוניים
- כלל הארגון
4. השוו בין הגרסה המקורית לגרסה המשופרת ונסחו מסקנה קצרה:
- מה שופר? (בהירות, דיוק, טון, נגישות).


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
  ],
  "4": [
    {
      id: 1,
      content: `כמנהלים ומנהלות, אנחנו פועלים לפי שגרות קבועות – פגישות, דוחות, תיאומים – שלעתים ממשיכות מכוח ההרגל, גם כשכבר אינן יעילות.
במערך המשימות הקרוב תוזמנו לעצור, לבחון מה עובד ומה פחות, ולשפר שגרות ניהול בעזרת כלי AI – בצורה פשוטה, מעשית ומותאמת לצרכים שלכם.
ההתנסות תכלול ניתוח, השוואה, התאמה אישית וניהול ממשקים – בשילוב כלים חכמים וחשיבה ניהולית עמוקה.


`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      content: `<b>מיפוי שגרות עבודה קיימות וזיהוי פערים</b>
1. היכנסו לכלי AI (Claude / Gemini / ChatGPT).
2. רשמו את שגרות הניהול שלכם (פגישות צוות, 1:1, דוחות, סיכומים, תיאומים וכו').
3. סמנו ליד כל שגרה:
✅ עובדת היטב
⚠️ מצריכה שיפור
❌ לא אפקטיבית
4. בקשו מהכלי לשאול שאלות מיקוד שיעזרו להבין למה חלק מהשגרות לא עובדות (בלי להציע פתרונות).
דוגמה: "הנה רשימת שגרות הניהול שלי. תעזור לי לשאול את עצמי שאלות שיעזרו להבין למה חלק מהן לא עובדות כמו שצריך."
5. קבלו 3–5 שאלות חכמות שישמשו אתכם להמשך בחירת השגרות לשיפור.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 3,
      content: `<b>בחירת שגרה לשיפור – חשיבה מונחית</b>
1. חזרו לרשימת השגרות מהמיפוי.
2. בחרו שגרה אחת שדורשת שינוי (לדוגמה: תיאום יומי, פתיחת יום, סיכום שבועי).
3. תארו אותה לכלי AI (Claude / Gemini / ChatGPT) עם הקשיים בה, ובקשו: "אל תציע לי פתרונות עדיין. עזור לי להבין מה צריך לבדוק, לשאול או לאבחן כדי לשפר את השגרה הזו."
4. קבלו שאלות מיקוד / כיווני חשיבה → נסחו בעצמכם אפשרות ראשונית לשדרוג השגרה.
5. חזרו על התהליך עם שני כלים שונים (למשל ChatGPT ו-Gemini) כדי לגוון נקודות מבט.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 4,
      content: `<b>יצירת פורמט לפגישות 1:1 עם עובדים</b>
1. חשבו על סוג הפגישות שאתם מקיימים (עם מי? באיזו תדירות? מה חסר בהן?).
2. הזינו לכלי AI (Claude / Gemini / ChatGPT) מידע רלוונטי:
- עובדים חדשים או ותיקים
- נושאים שנוטים "לברוח" מהפגישה (משוב, תמיכה, עומסים)
3. בקשו פורמט קבוע לפגישת 1:1 שמותאם למידע שלכם.
דוגמה: "אני מקיימת פגישות 1:1 עם כל עובד פעם בשבועיים, אבל זה נמשך יותר מדי זמן ובלי תכלית. תציע לי פורמט פשוט של 20 דקות עם מבנה קבוע."
4. קבלו פורמט מובנה → התאימו אותו לצרכים שלכם.


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 5,
      content: `<b>בניית שגרת ניהול מותאמת אישית לפי צורך משתנה</b>
1. בחרו צורך ניהולי בולט מהשבועות האחרונים:
⏱️ ייעול זמן
🧭 חשיבה אסטרטגית
🤲 האצלת משימות
⚡ קבלת החלטות בזמן
2. הזינו לכלי AI (Claude / Gemini / ChatGPT) את הצורך ובקשו שגרה שבועית קצרה (10–20 דקות) שמתאימה לו.
דוגמה: "אני מרגישה שאני עונה לאנשים כל השבוע בלי לתעדף. תעזור לי לבנות שגרת ניהול שבועית שתעזור לי להבין מה לעצור ומה להעביר לאחרים."
3. נסו את השגרה שבוע אחד.
4. כתבו תובנה מסכמת: מה עבד? מה נתקע?


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 6,
      content: `<b>עיצוב שגרה לניהול ממשקי עבודה</b>
1. תארו מול אילו ממשקים אתם עובדים (יחידות, ספקים, שותפים) + תדירות התיאום.
2. ציינו מה נוטה "ליפול בין הכיסאות".
3. בקשו מה-AI (Claude / Gemini / ChatGPT) לבנות שגרה קבועה הכוללת:
📅 פורמט לפגישת תיאום תקופתית
✅ מעקב סטטוס משימות/החלטות
📌 סיכום עם חלוקת אחריות ברורה
4. קבלו את ההצעה → התאימו אותה למציאות הארגונית שלכם.
דוגמה להנחיה:
"אני עובדת עם צוות פיתוח טכנולוגי על פרויקט משותף, אבל אין שגרה ברורה של תיאום. תבנה לי שגרה קבועה של תיאום דו-שבועי שתשמור על תנועה רציפה."


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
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
      content: `<b>ניתוח קורות חיים והכנה לראיונות בעזרת AI</b>
1. בחרו משרה אמיתית או פיקטיבית. תארו בקצרה:
- תחומי אחריות
- דרישות מרכזיות (ניסיון, כישורים, השכלה)
2. העלו 2–3 קורות חיים (אמיתיים או בדויים).
3. בקשו מה-AI:
🔎 ניתוח התאמה של כל מועמד לדרישות
➕ יתרונות / ➖ פערים / ❓ סימני שאלה
📊 סיכום השוואתי קצר בין המועמדים
דוגמה: "הנה תיאור תפקיד + קורות חיים של שלושה מועמדים. תנתח מי הכי מתאים, מהם היתרונות והחסרונות של כל אחד, ואיפה יש פערים."
4. בקשו מה-AI להציע שאלות לראיון:
- לבדיקת כישורים חלשים/לא מפורטים
- להתאמה לסגנון עבודה/צוות
- למוטיבציה והתאמה תרבותית
דוגמה: "תציע לי 5 שאלות לראיון עם מועמד X, שמתאימות לפערים שזיהית בקורות החיים שלו מול הדרישות."
5. סיימו בכתיבת תובנה אישית:
- מה עזר לי בתהליך הסינון?
- איך הכלי תמך בשיקול הדעת שלי כמנהל/ת?


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 3,
      content: `<b>קליטת עובד חדש – בניית חוויית Onboarding מותאמת</b>
1. תארו בקצרה את התפקיד: שם, תחומי אחריות, מבנה הצוות, אתגרים פוטנציאליים.
2. פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו תחילה שאלות מיקוד (לא פתרונות): "אני רוצה לבנות תהליך קליטה לעובד חדש בתפקיד X. אל תציע פתרונות עדיין – תעזור לי לחשוב אילו שאלות אני צריך לשאול את עצמי כדי לוודא שהתהליך יתאים לצוות ולתפקיד."
3. ענו על השאלות → בקשו מה-AI תכנית קליטה מותאמת שכוללת:
📅 לו"ז שבוע ראשון
📚 משימות למידה מדורגות
📧 מייל קבלת פנים
👥 מפגש חניכה עם המנהל
🤝 פעילות היכרות עם הצוות
📝 שאלון רפלקציה לסוף השבוע הראשון
4. שפרו רכיב אחד לפחות בעזרת prompting ממוקד: 
- "תשפר את הלו"ז כך שיתאים לעובד עם ניסיון קודם בתחום."
- "תשנה את ניסוח המייל שיהיה פחות פורמלי ויותר מזמין."


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 4,
      content: `<b>חניכה והכשרה בעזרת AI – בניית תהליך פיתוח מותאם</b>
1. בחרו עובד שזקוק לחניכה (חדש, עם תחום אחריות חדש, או ותיק שצריך חיזוק).
2. נסחו בקצרה את ההקשר והצורך:
- מה התפקיד?
- איזה תחום ידע/מיומנות דורש חניכה?
- מה רמת הניסיון או הידע?
- אילו אתגרים צפויים?
3. פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו:
"אל תציע פתרון עדיין – שאל אותי שאלות שיעזרו להבין מה לכלול בתהליך החניכה. חשוב לי להבין גם את רמת הידע, הסביבה והעדפות הלמידה."
4. ענו על השאלות או ספקו מידע נוסף לפי ההכוונה.
5. בקשו מה-AI לבנות תהליך חניכה מותאם הכולל:
📅 חלוקה לפי שבועות/נושאים
📝 משימות תרגול
👥 נקודות בקרה עם מנהל/חונך
🎯 תוצרים צפויים או מדדים
🗣️ תסריט לפגישה ראשונה (פתיח, ציפיות, שאלות)
📑 שאלון הבנה
💭 שאלון רפלקציה לעובד
6. שפרו לפחות רכיב אחד בעזרת prompt ממוקד, לדוגמה:
- "תתאים את התוכנית לעובד שמעדיף למידה עצמאית."
- "פשט את שפת השאלון כך שתתאים לעובד בלי רקע מקצועי."


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 5,
      content: `<b>תכנון והעברת שיחת משוב אישית בעזרת AI</b>
1. בחרו עובד (אמיתי או פיקטיבי) ותארו בקצרה:
- שם ותפקיד
- תחומי אחריות
- חוזקות בולטות
- אתגרים / נקודות לשיפור
- סיבה לקיום השיחה (אירוע, מגמה, תקרית וכו')
2. הוסיפו הקשר ניהולי:
- חד־פעמית או חלק משגרה?
- יש פורמט קבוע בארגון?
- תדירות מקובלת?
3. פנו ל-AI (Claude / Gemini / ChatGPT) ובקשו:
"אני מתכננת שיחת משוב עם עובד. אל תציע ניסוחים עדיין – תעזור לי לחשוב אילו שאלות כדאי לי לשאול את עצמי כדי לדייק את המסר, האווירה והכוונה של השיחה."
4. לאחר שהגדרתם מטרות → בקשו מה-AI:
✍️ פתיח רגיש ומקצועי
📌 עיקרי מסרים (חיזוקים + שיפור)
❓ שאלות פתוחות לשיח דו-כיווני
🗣️ משפטים לניהול שיחה טעונה/רגישה
🎯 תכנית פעולה קטנה לסיום
5. שפרו את הנוסח לפי הצורך:
- גרסה לעובד ותיק / חדש
- טון ישיר / עדין יותר
- התאמה לעובד שנוטה להתגונן


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
    {
      id: 6,
      content: `<b>בניית שיחת הערכה תקופתית בעזרת AI</b>
1. בחרו עובד (אמיתי או פיקטיבי) והגדירו:
- תפקיד
- רמת התפקיד (זוטר / ביניים / ניהולי)
- תדירות השיחה (שנתית / חצי-שנתית וכו')
- האם פורמלית לפי מדיניות או יוזמתכם
2. פנו ל-AI (ChatGPT / Claude / Gemini) ובקשו לבנות תבנית לשיחה הכוללת:
✍️ פתיח קצר
📊 סקירת ביצועים ויעדים
❓ שאלות רפלקציה לעובד
🌱 תחומי צמיחה והתפתחות
🎯 תכנית פעולה להמשך
🔄 אופציה לשילוב משוב 360°
3. בקשו גם דגשים לסטינג מוצלח: מקום, זמן, הכנה מראש, הקשבה, פתיחה שמזמינה שיח אמפתי.
4. בחנו את התבנית ובקשו התאמות לפי הצורך:
- עובד ותיק מול חדש
- טון ישיר מול עדין
- התאמה לתפקיד טכנולוגי / אדמיניסטרטיבי / שירותי
5. סיימו בכתיבת מסקנה אישית:
- מה עזר לי הכלי לנסח או לדייק?
- מה אאמץ לשיחות הבאות?


`,
      bgColor: "bg-blue-100",
      actions: [
        { type: 'link', label: 'Claude', url: 'https://claude.ai/' },
        { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/' },
        { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
    },
  ],
};

// Derived: what the carousel actually consumes
const TASK_INSTRUCTIONS: Record<string, InstructionCard[]> = Object.fromEntries(
  Object.entries(RAW_TASK_INSTRUCTIONS).map(([key, arr]) => [
    key,
    arr.map(card => ({ ...card, content: newlineToBr(card.content) })),
  ])
);

// (Removed) Padlet URLs and related button code

const TASKS: Record<string, { title: string; description: string; fileUrl?: string }> = {
  "1": {
    title: "איתור מסמכים והשוואה ביניהם",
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

  // Get task-specific buttons based on the current task
  const getTaskButtons = () => {
    // Render per-card actions if provided next to the instructions
    const rawCardsForTask = RAW_TASK_INSTRUCTIONS[validTaskId];
    const currentRawCard = rawCardsForTask?.[currentCardIndex];
    const actions = currentRawCard?.actions;

    if (actions && actions.length > 0) {
      return (
        <>
          {actions.map((action, index) => {
            const defaultColor: ActionColor = action.type === 'link' ? 'purple' : 'blue';
            const colorClass = ACTION_BUTTON_COLOR_CLASSES[action.color ?? defaultColor];
            if (action.type === 'link') {
              if (!action.url) return null;
              return (
                <AnimatedButton
                  key={`action-${index}`}
                  size="md"
                  onClick={() => window.open(action.url!, '_blank')}
                  icon={<ExternalLink size={20} />}
                  className={colorClass}
                >
                  {action.label}
                </AnimatedButton>
              );
            }

            if (action.type === 'download') {
              const fileUrlToUse = action.fileUrl ?? currentTask.fileUrl;
              if (!fileUrlToUse) return null;
              return (
                <AnimatedButton
                  key={`action-${index}`}
                  size="md"
                  onClick={() => handleDownload(fileUrlToUse)}
                  icon={<FileDown size={20} />}
                  className={colorClass}
                >
                  {action.label}
                </AnimatedButton>
              );
            }

            return null;
          })}
        </>
      );
    }
    // No actions for this card
    return null;
  };

  const handleTaskHeaderClick = (taskId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setExpandedTask(expandedTask === taskId ? '' : taskId);
  };

  const handleTaskSelect = (taskId: string) => {
    navigate(`/task/${taskId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-100 to-purple-100 shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <img 
              src="/maarach.png" 
              alt="המערך הדיגיטל הלאומי" 
              className="h-16 w-auto"
            />

          <h1 className="text-4xl font-bold text-gray-700">הבינה שעובדת איתי - MyDeskAi</h1>

            <img 
              src="/isra_ractangle.png" 
              alt="ישראל דיגיטלית" 
              className="h-14 w-auto"
            />
        </div>
      </header>

      <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
        {/* Sidebar */}
        <div className="w-80 bg-white/60 backdrop-blur-sm border-l border-gray-200 p-4 shadow-lg flex-shrink-0 overflow-y-auto max-h-[calc(100vh-5.5rem)] rounded-bl-3xl h-fit">
          <div className="space-y-3">
            {/* Tasks List */}
            <div className="space-y-2">
              <h4 className="text-base font-semibold text-gray-800 mb-2">התנסות במשימות משולחן העבודה</h4>
              {Object.entries(TASKS).map(([id, task]) => {
                const isActive = validTaskId === id;
                const isCompleted = completedTasks.has(id);
                
                return (
                  <div key={id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-3 h-auto rounded-2xl hover:bg-gray-50 transition-all duration-300"
                      onClick={(event) => handleTaskHeaderClick(id, event)}
                    >
                      <div className="text-right flex-1">
                        <div className={`text-sm font-semibold ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>
                          {task.title}
                        </div>
                        {isCompleted && (
                          <div className="flex items-center gap-1 mt-0.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                          </div>
                        )}
                      </div>
                      <div className="bg-gray-100 rounded-xl p-1.5">
                        {expandedTask === id ? 
                          <ChevronUp className="h-3.5 w-3.5 text-gray-600" /> : 
                          <ChevronDown className="h-3.5 w-3.5 text-gray-600" />
                        }
                      </div>
                    </Button>
                    
                    {expandedTask === id && (
                      <div className="px-3 pb-3">
                        <Button
                          variant="ghost"
                          className={`w-full p-2 h-auto text-xs rounded-xl transition-all duration-300 ${
                            isActive 
                              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md hover:text-white' 
                              : 'hover:bg-gray-100 hover:text-gray-700'
                          }`}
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
            <div className="pt-3 border-t border-gray-200">
              <Button
                variant="ghost"
                className="w-full p-3 h-auto rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-md transition-all duration-300"
                onClick={() => navigate('/intro')}
              >
                <div className="text-center">
                  <div className="font-semibold text-sm leading-tight">
                    פתרון אתגרים ארגוניים
                  </div>
                  <div className="font-semibold text-sm leading-tight">
                    באמצעות בינה מלאכותית
                  </div>
                </div>
              </Button>
            </div>
          </div>
        </div>
      
        {/* Main Content */}
        <div className="flex-1 p-8 overflow-x-hidden">
          <div className="bg-white rounded-3xl shadow-xl p-8 mx-8 max-w-6xl">
            <div className="max-w-5xl mx-auto px-6">
          <Header 
            title={currentTask.title}
                className="py-1 mb-6"
            size="sm"
          />
          
              <div className="w-full p-2 overflow-hidden">
                <h3 className="text-xl font-bold mb-4 text-center">הנחיות למשימה</h3>
            <InstructionCarousel 
              cards={taskInstructions} 
              key={`carousel-${validTaskId}`} 
            />
          </div>
          
              <div className="flex justify-center gap-4 mt-4">
            {getTaskButtons()}
          </div>
          
              <div className="flex flex-col items-center gap-5 mt-8 w-full max-w-md mx-auto">
            {/* Next task button - show on last card for all tasks or specifically card 6 for task 1 */}
            {(validTaskId !== "1" && currentCardIndex === taskInstructions.length - 1) || 
             (validTaskId === "1" && currentCardIndex === 5) ? (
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
        </div>
      </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}