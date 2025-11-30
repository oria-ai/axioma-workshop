import { InstructionCard, SubCard, CardAction } from '@/components/InstructionCarousel';

// Helper: convert newlines to <br> for HTML rendering in InstructionCarousel
export const newlineToBr = (s: string) =>
  s
    .replace(/\r\n/g, "\n")
    .replace(/\n{2,}/g, "<br><br>")
    .replace(/\n/g, "<br>");

// Intro screen data for each task - introText (white text) and cards (1, 3, or 4 blue cards)
export const TASK_INTRO_DATA: Record<string, {
  introText: string;
  cards: string[];
}> = {
  "0": {
    introText: `כדי לפתוח את ההתנסות ברוח יצירתית ושיתופית, תעצבו יחד תמונה של הצוות שלכם ותוסיפו לה נופך אישי והומוריסטי בעזרת כלי בינה מלאכותית.`,
    cards: [
      "תמונה אחת שווה אלף מילים, ובטח כשהיא של צוות מנצח!\nמטרה: התנסות חוויתית עם אחת מיכולות כלי הבינה המלאכותית היוצרת \n(GEN AI) - יצירת תמונה ועיבודה."
    ]
  },
  "2": {
    introText: `כדי לאפשר לכם לקבל החלטות ניהוליות מבוססות נתונים ומידע איכותי, תתנסו בעבודה עם כלי בינה מלאכותית שיסייעו לכם לנתח, להשוות ולהפיק תובנות ממסמכים מקצועיים.`,
    cards: [
      "איתור מסמכים",
      "השוואה בין מסמכים",
      "ניתוח מסמכים",
      "יצירת תוצר מסכם"
    ]
  },
  "3": {
    introText: `במסגרת סדרת המשימות תתנסו בשימוש בכלי AI ככלי תומך בקבלת החלטות ניהוליות שוטפות - ובפרט בתהליך בניית תכנית עבודה ותקציב.`,
    cards: [
      "הגדרת מטרות",
      "חידוד משימות ואבני דרך",
      "משאבים ותיעדוף",
      "הצגת התוצר במצגת",
    ]
  },
  "4": {
    introText: `במהלך המשימות הקרובות תתנסו בכלי בינה מלאכותית שיאפשרו לכם לחדד ולשפר את יכולות התקשורת הכתובה שלכם.`,
    cards: [
      "כתיבה וניסוח מלל בסיסי",
      "התאמה לקהל יעד",
      "שיפור ודיוק תוכן"
    ]
  },
  "5": {
    introText: `לפעמים אנחנו עובדים בלי להספיק לעצור ולחשוב. במשימה זו נעצור ונבחן מה עובד טוב יותר ומה פחות.`,
    cards: [
      "מיפוי שגרות עבודה",
      "ייעול שגרות עבודה",
      "יצירת פורמט פגישות עם עובדים",
      "עיצוב שגרות לניהול ממשקי עבודה",
    ]
  },
  "6": {
    introText: `במהלך סדרת המשימות תתנסו בכלי בינה מלאכותית כדי לשפר את ניהול המשאבים האנושיים שלכם.`,
    cards: [
      "ניתוח קורות חיים", 
      "בניית תהליך קליטת עובד.ת",
      "בניית תוכנית חניכה",
      "תכנון שיחות משוב והערכה",
    ]
  }
};

// Centralized tooltips for AI tools
export const TOOL_TOOLTIPS: Record<string, string> = {
  'perplexity': 'מנוע חיפוש חכם שמחזיר תשובות קצרות וברורות עם מקורות אמינים, חוסך זמן בחיפוש מידע.',
  'chatgpt': 'כלי גמיש ורב־שימושי, מתאים גם לשיחה יומיומית וגם ליצירת תוצרים פרקטיים (מסמכים, סיכומים, טבלאות) במהירות.',
  'claude': '"עוזר אישי" רגיש וברור, מצטיין בניתוח והבנה של מסמכים ארוכים ומורכבים, ויודע להסביר בצורה "אנושית".',
  'gemini': 'כלי של גוגל, משתלב היטב עם Gmail, Docs וDrive, ומאפשר עבודה נוחה עם מידע, טקסטים ותמונות במקום אחד.',
  'notebooklm': 'כלי מחקר ולמידה, מאפשר להעלות חומרים קיימים (מצגות, מסמכים) ולהפיק מהם תובנות, סיכומים או אפילו תסריט לפודקאסט.',
  'gamma': 'כלי ליצירת מצגות באמצעות AI, מאפשר להעלות תוכן וליצור מצגות בצורה אוטומטית ומהירה.',
  'nano-banana': 'כלי ליצירת תמונות מצחיקות ויצירתיות בעזרת בינה מלאכותית.',
};

// Instructions (parsed from tasks-new.csv)
export const RAW_TASK_INSTRUCTIONS: Record<string, Array<{ 
  id: number; 
  content?: string; 
  title?: string;
  subCards?: SubCard[];
  bgColor: string; 
  actions?: CardAction[];
  introPart1?: string;
  introPart2?: string;
}>> = {
  "0": [
    {
      id: 1,
      content: `כדי לפתוח את ההתנסות ברוח יצירתית ושיתופית, תעצבו יחד תמונה של הצוות שלכם ותוסיפו לה נופך אישי והומוריסטי בעזרת כלי בינה מלאכותית.

תמונה אחת שווה אלף מילים, ובטח כשהיא של צוות מנצח!
מטרה: התנסות חוויתית עם אחת מיכולות כלי הבינה המלאכותית היוצרת (GEN AI) - יצירת תמונה ועיבודה.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "יצירת תמונת צוות עם AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `פיתחו תיקייה על שולחן העבודה שלכם, שתשמש אתכם בכל העבודה עם הממשק.`,
        },
        {
          id: 2,
          content: "צלמו את כל חברי הצוות ושימרו את התמונה בתיקייה שפתחתם במיוחד לטובת התנסות זו.",
        },
        {
          id: 3,
          content: `העלו את התמונה למודל Nano Banana שפועל בתוך Gemini:
          א. בשורת החיפוש, לחצו על "Tools"
          ב. בחלון שנפתח, לחצו על "Create images"
          ג. לחצו על ה +
          ד. תעלו את התמונה שיצרתם`,
          actions: [
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
          ],
        },
        {
          id: 4,
          content: "הסירו את הרקע הקיים בתמונה ובחרו רקע חדש באווירת הכנס באמצעות כתיבת הנחייה בשורת הפרומפט.",
        },
        {
          id: 5,
          content: "העלו את התמונה לפאדלט",
          actions: [
            { type: 'link', label: 'Padlet', url: 'https://padlet.com/axiomedu25/mydeskai-4llptfwecil07kvg', tooltipKey: 'padlet' },
          ],
        },
      ],
    },
  ],
  // New bridge step between 0 and 2 (no carousel needed, but keep a minimal intro card)
  "1": [
    {
      id: 1,
      content: `מסך חיבור לסוכן ה-AI: סריקת QR, התחלת שיחה, והעלאת התוצר לפאדלט.`,
      bgColor: "bg-blue-100",
    }
  ],
  "2": [
    {
      id: 1,
      content: `כדי לאפשר לכם לקבל החלטות ניהוליות מבוססות נתונים ומידע איכותי, תתנסו בעבודה עם כלי בינה מלאכותית שיסייעו לכם לנתח, להשוות ולהפיק תובנות ממסמכים מקצועיים.
תתחילו באיתור מסמכים והשוואת מדיניות, תמשיכו לניתוח מעמיק של תוכן ותובנות, ותסיימו ביצירת תוצר יישומי - הכול כחלק מתהליך קבלת החלטות מושכל ויעיל המבוסס על ניתוח איכותי של מידע.`,
      introPart1: `כדי לאפשר לכם לקבל החלטות ניהוליות מבוססות נתונים ומידע איכותי, תתנסו בעבודה עם כלי בינה מלאכותית שיסייעו לכם לנתח, להשוות ולהפיק תובנות ממסמכים מקצועיים.`,
      introPart2: `תתחילו באיתור מסמכים והשוואת מדיניות, תמשיכו לניתוח מעמיק של תוכן ותובנות, ותסיימו ביצירת תוצר יישומי - הכול כחלק מתהליך קבלת החלטות מושכל ויעיל המבוסס על ניתוח איכותי של מידע.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "חיפוש והשוואת מדיניות שימוש אחראי ב-AI בישראל ובאירופה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `פיתחו תיקייה על שולחן העבודה שלכם, שתשמש אתכם בכל העבודה עם הממשק.`,
        },
        {
          id: 2,
          content: "היכנסו לאחד ממודלי השפה - Chat-GPT / Claude / Gemini.",
          actions: [
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
          ],
        },
        {
          id: 3,
          content: "בקשו מהצ'אט שימצא מסמך מדיניות רשמי ועדכני על שימוש אחראי ב-AI ממדינה באירופה (למשל גרמניה, צרפת, פינלנד או האיחוד האירופי), והורידו אותו לתיקייה.",
        },
        {
          id: 4,
          content: "בואו נמצא את מסמך המדיניות של מדינת ישראל. היכנסו לקישור מאתר GOV.IL",
          actions: [
            { type: 'link', label: 'GOV.IL', url: 'https://drive.google.com/file/d/14p1kiohS6Sebg7376RTAquNikdyoY6D7/view', tooltipKey: 'gov.il' },  
          ],
        },
        {
          id: 5,
          content: "היכנסו ל - NotebookLM",
          actions: [
            { type: 'link', label: 'NotebookLM', url: 'https://notebooklm.google.com/', tooltipKey: 'notebooklm' },
          ],
        },
        {
          id: 6,
          content: "הדביקו את הקישור שמצאתם בסעיף 2, וכן את הקישור מהאתר של GOV.IL ",
        },
        {
          id: 7,
          content: 'כתבו בשורת החיפוש: צור לי השוואה בין המדיניות של מדינת ישראל לבין המדיניות שעולה מהקישור שצירפתי.\n\n(אתם יכולים לבקש התייחסות להיבטים שונים כמו נקודות זהות והבדלים, עקרונות חוזרים וכדומה).',
        },
        {
          id: 8,
          content: "בקשו מהכלי שימיר לכם את ההשווה לטבלה (במידה והוא לא עשה את זה בעצמו)",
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
          content: "לאחר איתור המסמך האירופי, הורידו ושימרו את המסמך כ PDF בתיקייה שפתחתם.",
        },
        {
          id: 2,
          content: "העלו את השני הקבצים ל chat gpt / claude / gemini ובקשו ממנו שיבצע השוואה על בסיס פרמטרים שנראים לכם רלוונטים כמו: מציאת נקודות דמיון ושוני, עקרונות חוזרים, התייחסויות ייחודיות.",
          actions: [
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
          ],
        },
        {
          id: 3,
          content: "המסמך הישראלי כבר מצורף – את האירופי תאתרו בעצמכם בעזרת chat gpt / claude / gemini",
          isTip: true,
        },
      ],
    },
    {
      id: 4,
      title: "השוואת מדיניות באקסל עם כלי שפה",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מ- Chat-GPT / Claude / Gemini להכין טבלה שמשווה בין ההמלצות המרכזיות (דמיון והבדלים), בצורה המתאימה לייצוא לאקסל (בפורמט .CSV).`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
      ],
    },
    {
      id: 5,
      title: "העמקה ויצירת פודקאסט ב-NotebookLM",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "הדביקו את התובנות מהכלי בו השתמשתם ב-NotebookLM.",
          actions: [
            { type: 'link', label: 'NotebookLM', url: 'https://notebooklm.google.com/', tooltipKey: 'notebooklm' },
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
          content: "העתיקו את הקישור לפודקאסט (על ידי לחיצה על כפתור share) והדביקו אותו בפאדלט.",
          actions: [
            { type: 'link', label: 'Padlet', url: 'https://padlet.com/axiomedu25/mydeskai-4llptfwecil07kvg', tooltipKey: 'padlet' },
          ],
        },
        {
          id: 6,
          content: "בזמן שהנוטבוק חושב ניתן להתקדם הלאה עד שמייצר את הפודקאסט.",
          isTip: true,
        },
      ],
    }],
    "3": [
    {
      id: 1,
      content: `במסגרת סדרת המשימות תתנסו בשימוש בכלי AI ככלי תומך בקבלת החלטות ניהוליות שוטפות - ובפרט בתהליך בניית תכנית עבודה ותקציב. תעברו תהליך מדורג, שיסייע לכם לחדד מטרות, לתרגם אותן למשימות, לאמוד משאבים ולבצע תיעדוף - עד ליצירת תוצר יישומי שניתן להציג או להוציא לפועל.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "ניסוח מטרות ויעדים בפשטות",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בקשו מאחד מכלי ה-AI המצורפים מטה לעזור לכם לנסח מטרות ויעדים לתוכנית העבודה הבאה, לפי תחום האחריות שלכם.
הזינו נתונים כלליים או מצגות / טיוטות קיימות במידה ויש: 
- תחום עיסוק היחידה
- סוג התוכנית (שנתית / פרויקט / שיפור ממשקים / הטמעת מערכת ועוד)
- אילוצים עיקריים (כוח אדם, תקציב, רגולציה)
- יעדים כלליים שחשובים לכם (למשל: שיפור שירות, חדשנות, ביצועים)`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 2,
          content: `🧠 טיפ: בקשו גם ניסוחים בסטנדרטים של SMART:
S - Specific: מטרה ברורה וממוקדת, לא כללית או עמומה
M - Measurable: ניתן למדוד הצלחה באופן כמותי או איכותי
A - Achievable: המטרה אפשרית לביצוע, ריאלית
R - Relevant: המטרה רלוונטית לתחום הפעולה או ליעדים הארגוניים
T - Time-bound: תחומה בזמן, עם מועד יעד ברור`,
          isTip: true,
        },
        {
          id: 3,
          content: `דייקו את המטרות והיעדים שיתאימו לתכנית העבודה שלכם`,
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
          content: `בקשו מכלי ה-AI שבחרתם קודם להציע עבור כל אחת מהמטרות:
- משימות מרכזיות לביצוע
- לוחות זמנים כלליים
- תלויות בין שלבים`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 2,
          content: `🛠 ניתן לבקש שיציג את זה כטבלה או תרשים גאנט בסיסי.`,
          isTip: true,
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
          content: `הזינו את המשימות שזיהיתם, ובקשו מכלי ה-AI שבחרתם להציע אילו משאבים דרושים לביצוע (כוח אדם, תקציב, ציוד וכו').
לאחר מכן, בקשו לבנות טיוטת תקציב בסיסית - כולל הצעת חלוקה בין סעיפים.`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 2,
          content: `💡 ניתן להוסיף הנחיה שיתחשב במגבלות תקציב (למשל "סך הכל תקציב: 1.5 מיליון ש"ח").`,
          isTip: true,
        },
      ],
    },
    {
      id: 5,
      title: "סיכום ויצירת מצגת",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `העזרו בכלי שבחרתם או באחד מכלי ה AI שלמטה לתכנן את המצגת.
בקשו ממנו סיוע בתכנון המצגת - 
בחירת הנושאים העיקריים, חלוקת השקפים והתוכן הנדרש.`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
      ],
    },
    {
      id: 6,
      title: "עיצוב מצגת",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `לאחר שסיכמתם את התכנים עם כלי ה-AI, עברו ל-Gamma AI כדי לעצב מצגת מסודרת וברורה לתכנית העבודה שלכם.
הזינו את תקציר התכנית, רשימת המשימות או התקציב - והמערכת תיצור עבורכם שקפים אוטומטיים עם עיצוב נקי ומודרני.`,
          actions: [
            { type: 'link', label: 'GAMMA', url: 'https://gamma.app/', tooltipKey: 'gamma' },
          ],
        },
        {
          id: 2,
          content: `מה לבקש מה-AI של Gamma:
- יצירת מצגת בת 5-8 שקפים
- הדגשת מטרות, יעדים ומשימות עיקריות
- שימוש באייקונים וגרפים בסיסיים להצגת נתונים
- התאמת הפורמט למצגת הנהלה`,
        },
        {
          id: 3,
          content: "שמרו את המצגת בפאדלט.",
          actions: [
            { type: 'link', label: 'Padlet', url: 'https://padlet.com/axiomedu25/mydeskai-4llptfwecil07kvg', tooltipKey: 'padlet' },
          ],
        },
        {
          id: 4,
          content: `💡 טיפ לעיצוב:
בחרו תבנית צבעים אחידה והימנעו מעומס טקסט.
בכל שקף - משפט מפתח אחד או תרשים אחד בלבד.`,
          isTip: true,
        },
      ],
    },
  ],
  "4": [
    {
      id: 1,
      content: `במהלך המשימות הקרובות תתנסו בכלי בינה מלאכותית שיאפשרו לכם לחדד ולשפר את יכולות התקשורת הכתובה שלכם. תעברו תהליך מדורג - מהעברת מסר פשוט, דרך התאמת טון לקהל היעד, ועד ניתוח ושיפור תגובות רגישות ומסרים ארגוניים. בסיום, תפיקו מסרים כתובים ברורים, מדויקים ומותאמים, כשה-AI מלווה אתכם בתמיכה יומיומית בניהול ובהעברת מסרים אפקטיבית.`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "כתיבת מייל מקצועי ממוקד וברור",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `בחרו נושא לפנייה (לדוגמה: תזכורת לדו"ח, בקשת לוחות זמנים, עדכון נהלים).`,
        },
        {
          id: 2,
          content: `בחרו באחד מכלי הבינה המלאכותית הבאים:
Claude / Gemini / ChatGPT:
בקשו ממנו - "נסח מייל מקצועי הכולל את הנקודות הבאות: (נסחו את הנקודות שחשובות לכם כמו למשל תזכורת, מועד, הקשר, מה נדרש וכודומה)".`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 3,
          content: "השוו בין המייל שכתבתם לבין הנוסח של הכלי - וערכו שינויים במידת הצורך.",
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
          content: `כעת נתרגל התאמה של טון וסגנון לקהלים או סיטואציות שונות.
העתיקו את המייל שיצרתם במשימה הקודמת ובקשו מכלי AI שבחרתם לנסח אותו מחדש באחד הסגנונות:
יותר מעודד
פחות פורמלי
יותר סמכותי
טון שירותי או ניהולי ברור`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 2,
          content: "בחרו סגנון שמתאים לאופי הארגון או למקבל ההודעה.",
          isTip : true,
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
          content: `בחרו כלי בינה מלאכותית:
Claude / Gemini / ChatGPT
ובקשו ממנו תגובה הכוללת:
- התנצלות על אי הנוחות
- הסבר תמציתי למצב
- הפניה לגורם רלוונטי או קישור להמשך טיפול`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: `בקשו מאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
"נסח מייל ארגוני מקצועי, ברור ולא מתנשא, הכולל את הנקודות הבאות…"`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
      title: "שיפור מסמך הנחיות או מדיניות - ניסוח מנהיגותי בעזרת AI",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "בחרו מסמך קיים או טיוטה (הנחיה, מדיניות פנימית, פוסט הנהלה, סיכום פגישה).",
        },
        {
          id: 2,
          content: `הדביקו את הטקסט באחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
ובקשו:
- ניתוח בהירות ואפקטיביות המסר.
- זיהוי נקודות שעלולות להיות מבלבלות/מאיימות.
- הצעה לניסוח מחדש לפי הקהל והפורמט (הנחיה, מדיניות, תזכיר).`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
      ],
    },
  ],
  "5": [
    {
      id: 1,
      content: `לפעמים אנחנו עובדים בלי להספיק לעצור ולחשוב. במשימה זו נעצור ונבחן מ עובד טוב יותר ומה פחות.
תבצעו ניתוח, השוואה והתאמה אישית לצרכים שלכם. בנוסף, תלמדו לנהל ממשקים בצורה יעילה יותר, וכל זאת בשילוב כלים חכמים וניהול מבוסס חשיבה מעמיקה`,
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: "מיפוי שגרות עבודה קיימות וזיהוי פערים",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: `היכנסו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: "קבלו 3-5 שאלות חכמות שישמשו אתכם להמשך בחירת השגרות לשיפור.",
        },
      ],
    },
    {
      id: 3,
      title: "בחירת שגרה לשיפור - חשיבה מונחית",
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
          content: `תארו אותה לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
עם הקשיים בה, ובקשו: "אל תציע לי פתרונות עדיין. עזור לי להבין מה צריך לבדוק, לשאול או לאבחן כדי לשפר את השגרה הזו."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: `הזינו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
מידע רלוונטי:
- עובדים חדשים או ותיקים
- נושאים שנוטים "לברוח" מהפגישה (משוב, תמיכה, עומסים)`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: `הזינו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
את הצורך ובקשו שגרה שבועית קצרה (10-20 דקות) שמתאימה לו.
דוגמה: "אני מרגישה שאני עונה לאנשים כל השבוע בלי לתעדף. תעזור לי לבנות שגרת ניהול שבועית שתעזור לי להבין מה לעצור ומה להעביר לאחרים."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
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
          content: `בקשו מאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
לבנות שגרה קבועה הכוללת:
📅 פורמט לפגישת תיאום תקופתית
✅ מעקב סטטוס משימות/החלטות
📌 סיכום עם חלוקת אחריות ברורה`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 4,
          content: `קבלו את ההצעה ← התאימו אותה למציאות הארגונית שלכם.
דוגמה להנחיה:
"אני עובדת עם צוות פיתוח טכנולוגי על פרויקט משותף, אבל אין שגרה ברורה של תיאום. תבנה לי שגרה קבועה של תיאום דו-שבועי שתשמור על תנועה רציפה."`,
        },
      ],
    },
  ],
  "6": [
    {
      id: 1,
      content: `במהלך סדרת המשימות תתנסו בכלי בינה מלאכותית כדי לשפר את ניהול המשאבים האנושיים שלכם - מהערכת מועמדים ועד פיתוח עובדים ושיחות משוב. תלמדו לנתח קורות חיים, לבנות חוויות קליטה מותאמות, ליצור תכניות חניכה אישיות ולתכנן שיחות משוב והערכה תקופתית. בסיום, תפיקו תבניות, תכניות ונוסחי שיחות ברורים ומותאמים, כשה-AI מלווה אתכם בתמיכה יומיומית בהחלטות ניהוליות וביישום מיידי.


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
          content: "העלו 2-3 קורות חיים (אמיתיים או בדויים).",
          actions: [
            { type: 'download', label: 'קבצי קורות חיים פיקטיביים לתרגול', fileUrl: 'https://drive.google.com/drive/folders/1_UQc5Vh_P1Qb3DPPXxOOlfPUlbqaHYv8?usp=sharing' },
          ],
        },
        {
          id: 3,
          content: `בחרו באחד מכלי הבינה המלאכותית שלמטה ובקשו ממנו:
🔎 ניתוח התאמה של כל מועמד לדרישות
➕ יתרונות / ➖ פערים / ❓ סימני שאלה
📊 סיכום השוואתי קצר בין המועמדים
דוגמה: "הנה תיאור תפקיד + קורות חיים של שלושה מועמדים. תנתח מי הכי מתאים, מהם היתרונות והחסרונות של כל אחד, ואיפה יש פערים."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
      title: "קליטת עובד חדש - בניית חוויית Onboarding מותאמת",
      bgColor: "bg-blue-100",
      subCards: [
        {
          id: 1,
          content: "תארו בקצרה את התפקיד: שם, תחומי אחריות, מבנה הצוות, אתגרים פוטנציאליים.",
        },
        {
          id: 2,
          content: `פנו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
ובקשו תחילה שאלות מיקוד (לא פתרונות): "אני רוצה לבנות תהליך קליטה לעובד חדש בתפקיד X. אל תציע פתרונות עדיין - תעזור לי לחשוב אילו שאלות אני צריך לשאול את עצמי כדי לוודא שהתהליך יתאים לצוות ולתפקיד."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
      title: "חניכה והכשרה בעזרת AI - בניית תהליך פיתוח מותאם",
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
          content: `פנו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
ובקשו:
"אל תציע פתרון עדיין - שאל אותי שאלות שיעזרו להבין מה לכלול בתהליך החניכה. חשוב לי להבין גם את רמת הידע, הסביבה והעדפות הלמידה."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: `פנו לאחד מכלי הבינה המלאכותית לבחירתכם:
Claude / Gemini / ChatGPT
ובקשו:
"אני מתכננת שיחת משוב עם עובד. אל תציע ניסוחים עדיין - תעזור לי לחשוב אילו שאלות כדאי לי לשאול את עצמי כדי לדייק את המסר, האווירה והכוונה של השיחה."`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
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
          content: `פנו לאחד מכלי הבינה המלאכותית לבחירתכם:
ChatGPT / Claude / Gemini
ובקשו לבנות תבנית לשיחה הכוללת:
✍️ פתיח קצר
📊 סקירת ביצועים ויעדים
❓ שאלות רפלקציה לעובד
🌱 תחומי צמיחה והתפתחות
🎯 תכנית פעולה להמשך
🔄 אופציה לשילוב משוב 360°`,
          actions: [
            { type: 'link', label: 'Claude', url: 'https://claude.ai/', tooltipKey: 'claude' },
            { type: 'link', label: 'Gemini', url: 'https://gemini.google.com/', tooltipKey: 'gemini' },
            { type: 'link', label: 'ChatGPT', url: 'https://chatgpt.com', tooltipKey: 'chatgpt' },
          ],
        },
        {
          id: 3,
          content: "בקשו גם דגשים לבניית אווירה מוצלחת במפגש: מקום, זמן, הכנה מראש, הקשבה, פתיחה שמזמינה שיח אמפתי.",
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
export const TASK_INSTRUCTIONS: Record<string, InstructionCard[]> = Object.fromEntries(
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

export const TASKS: Record<string, { title: string; shortTitle: string; description: string; fileUrl?: string }> = {
  "0": {
    title: "משימת פתיחה - יצירת תמונה ועיבודה",
    shortTitle: "משימת פתיחה",
    description: "יצירת תמונת צוות עם AI"
  },
  "1": {
    title: "שיתוף פעולה עם סוכן ה-AI",
    shortTitle: "משימת הכרות - שיתופי פעולה וחיבורים",
    description: "מבוא: יצירת חיבורים והעלאה לפאדלט"
  },
  "2": {
    title: "איתור מסמכים והשוואה ביניהם",
    shortTitle: "איתור מסמכים והשוואה ביניהם",
    description: "ניתוח השוואתי"
  },
  "3": {
    title: "תוכניות עבודה ותכנון פרוייקט",
    shortTitle: "תוכניות עבודה ותכנון פרוייקט",
    description: "תכניות עבודה ותקציב"
  },
  "4": {
    title: "תקשורת ארגונית אפקטיבית",
    shortTitle: "תקשורת ארגונית אפקטיבית",
    description: "תקשורת כתובה"
  },
  "5": {
    title: "ניהול יעיל של שגרות עבודה",
    shortTitle: "ניהול יעיל של שגרות עבודה",
    description: "שגרות עבודה"
  },
  "6": {
    title: "חוויית עובד: מיון, קליטה ומשוב",
    shortTitle: "חוויית עובד: מיון, קליטה ומשוב",
    description: "מיומנויות ניהול"
  },
};
