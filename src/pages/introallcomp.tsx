import { useState } from "react";
import BlobBackground from "@/components/BlobBackground";
import { motion } from "framer-motion";
import { Zap, Rocket, Server, ChevronsUp, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BotCard from "@/components/workshop/BotCard";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import TipsSection from "@/components/workshop/TipsSection";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// Challenge data for the cards
const challenges = [
  {
    title: "FAST FORWARD",
    description: "איך ניתן לשדרג את השירותים שאנחנו מספקים למשרדים הממשלתיים באמצעות טכנולוגיות מתקדמות כדי לעמוד בקצב השינוי המהיר?",
    icon: <Zap size={24} />,
    color: "purple"
  },
  {
    title: "develop the Delivery",
    description: "איך ניתן לשפר את תהליכי הפיתוח בעזרת טכנולוגיות מתקדמות, ולהפוך אותם לחכמים ומהירים יותר ולזרז את  ה delivery   ומבלי לפגוע באיכות",
    icon: <Rocket size={24} />,
    color: "orange"
  },
  {
    title: "ענן בלי סערות",
    description: "איך ניתן לנצל חדשנות למעבר לענן בצורה אופטימלית, תוך צמצום סיכונים ושמירה על יציבות השירותים הממשלתיים?",
    icon: <Server size={24} />,
    color: "blue"
  },
  {
    title: "פרודוקטיביות 2.0",
    description: "איך ניתן לרתום כלים דיגיטליים וחדשנות כדי להפחית עומס אדמיניסטרטיבי ולשפר את זרימת העבודה בארגונים ממשלתיים?",
    icon: <ChevronsUp size={24} />,
    color: "teal"
  }
];

// Bot card data
const botCards = [
  { 
    id: 1, 
    name: "חכם", 
    subtitle: "אני מומחה לאפיון וזיהוי בעיות שורש ארגוניות. אני כאן כדי לעזור לכם לזהות ולזקק את האתגר שאתם רוצים לטפל בו ולהגיע לשורש של הבעיה"
  },
  { 
    id: 2, 
    name: "רשע", 
    subtitle: "אין מכשול שאני לא יכול לעקוף, אין בעיה שאין לה פתרון. אני מסתגל לכל מצב, חושב אחרת, ומוצא דרכים חכמות גם כשנראה שאין דרך."
  },
  { 
    id: 3, 
    name: "תם", 
    subtitle: "אומנם אני נראה תמים, אבל כשזה מגיע לפיילוט המשנה משתנה. אני בונה גרסה ראשונית לבחינת הפתרונות, בודק, משפר, ומתקדם צעד אחר צעד עד שייצאו מים מן הסלע."
  },
  { 
    id: 4, 
    name: "שאינה יודעת לשאול", 
    subtitle: "אני לא שואלת הרבה, אבל מספרת סיפורים מעולה, אני כאן לבנות סטוריטלינג שיהפוך את הרעיון שלכם למסע שמשאיר חותם."
  }
];

export default function NewOpening() {
  const navigate = useNavigate();
  const [showTipsDialog, setShowTipsDialog] = useState(false);
  
  const handleContinue = () => {
    localStorage.setItem("tipsIconVisible", "true");
    setShowTipsDialog(false);
    navigate("/challenge");
  };

  return (
    <BlobBackground>
      <div className="container min-h-screen py-2 rtl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header Section */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text">
              פתרון אתגרי המערך באמצעות סוכני AI
            </h1>
            
            <div className="glass-card p-4 mb-6 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl">
              <p className="text-lg leading-relaxed mb-3">
                עכשיו כשהוכחתם שיש לכם את זה, הגיע הזמן לפגוש סוכנים דיגיטליים במסע! מעתה, אתם לא לבד – סוכני AI כאן כדי להיות מכפיל כוח!
              </p>
              <p className="text-lg leading-relaxed mb-3">
                הם ילוו אתכם וידריכו אתכם בכל שלב במשימה.
              </p>
              <p className="text-lg leading-relaxed mb-3">
                אבל מה זה בכלל סוכן AI? כלי בינה מלאכותית שתוכננה מראש לבצע משימות ספציפיות בצורה אוטומטית, כמו עוזר דיגיטלי שיודע לענות, לנתח או לבצע פעולות לפי הצורך.
              </p>
              <p className="text-lg leading-relaxed mb-3">
                בחלק הקודם, כדי להשיג תוצאות טובות יותר, בתחילת כל משימה היה צריך להסביר איזו משימה אתם רוצים שיבצע, לאיזו מומחיות אתם מצפים ממנו וכל הזמן לתת לו הנחיות.
              </p>
              <p className="text-lg leading-relaxed mb-3">
                סוכן AI כבר מתוכנת לביצוע משימות ספציפיות בעולמות תוכן מוגדרים, הוא מומחה במשימה וכל שנותר לכם להתחיל להתייעץ איתו ללא צורך בהקדמות מיותרות.
              </p>
              <p className="text-xl font-bold mt-4">
                אז איפה נפגוש את הסוכנים?
              </p>
              <p className="text-lg leading-relaxed">
                לפניכם 4 אתגרים הלקוחים משולחן העבודה של מערך הדיגיטל, בהמשך תבחרו אתגר אחד שמעניין אתכם ותציעו לו פתרון. אל דאגה, כדי לענות על האתגר הכנו לכם סוכנים שילוו אתכם בכל השלבים במסע
              </p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mb-4 text-center">
            אלו האתגרים:
          </h3>
          
          {/* Challenge Cards */}
          <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={`glass-card p-4 rtl bg-gradient-to-b shadow-lg rounded-xl h-full
                    ${challenge.color === 'blue' ? 'from-incubator-blue/20 to-incubator-blue/5 border-incubator-blue/30' : ''}
                    ${challenge.color === 'purple' ? 'from-incubator-purple/20 to-incubator-purple/5 border-incubator-purple/30' : ''}
                    ${challenge.color === 'orange' ? 'from-incubator-orange/20 to-incubator-orange/5 border-incubator-orange/30' : ''}
                    ${challenge.color === 'teal' ? 'from-incubator-teal/20 to-incubator-teal/5 border-incubator-teal/30' : ''}
                  `}>
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                        ${challenge.color === 'blue' ? 'bg-incubator-blue text-white' : ''}
                        ${challenge.color === 'purple' ? 'bg-incubator-purple text-white' : ''}
                        ${challenge.color === 'orange' ? 'bg-incubator-orange text-white' : ''}
                        ${challenge.color === 'teal' ? 'bg-incubator-teal text-white' : ''}
                      `}>
                        {challenge.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
                        <p className="text-muted-foreground">{challenge.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Design Thinking Section */}
            <div className="glass-card p-4 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl mb-8">
              <p className="text-xl leading-relaxed mb-4">
                כדי לעמוד במשימה של הצגת פיתרון לאתגר, תעברו את השלבים הבאים. השלבים האלו הם חלק מתהליך שלם שנקרא <span className="font-bold">DESIGN THINKING</span>
              </p>
              <p className="font-bold text-xl mb-3">שלבי העבודה הם:</p>
              <ol className="list-decimal pr-6 space-y-2 mb-4">
                <li>דיוק האתגר – מציאת מקרה ספציפי שנרצה להתמקד בו</li>
                <li>מציאת פתרון חדשני, יצירתי וישים</li>
                <li>MVP – בניית מוצר ראשוני לבחינה לפיילוט של הפתרון</li>
                <li>פיץ' – איך לספר "ולמכור" את סיפור הפתרון</li>
              </ol>
              <p className="text-xl font-bold mb-3">
                ראו איזה פלא – כל שלב בתהליך מלווה ע"י אחד הבנים:
              </p>
            </div>
          </div>
          
          {/* Bot Cards */}
          <div className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {botCards.map((bot, index) => (
                <motion.div
                  key={bot.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <BotCard
                    name={bot.name}
                    icon={<></>}
                    subtitle={bot.subtitle}
                    index={index}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Final Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-card p-4 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl mb-6"
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold">אז מה עושים עכשיו? איך תנצחו?</h3>
            </div>
            
            <ul className="space-y-4 mb-6">
              <li>
                <p className="text-lg">תבחרו אתגר להתמקד בו</p>
              </li>
              <li>
                <p className="text-lg">תעבדו על פי השלבים, בכל שלב עם הסוכן הרלבנטי בהתאם למומחיות שלו</p>
              </li>
              <li>
                <p className="text-lg">תבנו מצגת מנצחת שתסנוור את כולם! (כמובן בעזרת כלי AI)</p>
              </li>
            </ul>
            
            <div className="mb-4">
              <p className="text-lg font-bold">הצוות שיצליח לשלב יצירתיות, שיתוף פעולה וחשיבה מחוץ לקופסה – יכבוש את הפסגה!</p>
            </div>
            
            <div className="mb-6">
              <p className="text-lg">האם אתם הצוות שייקח את התואר והפרס?</p>
            </div>
            
            <div className="flex items-center gap-2 mb-4 justify-center">
              <p className="text-xl font-bold">יאללה, צאו לדרך!</p>
            </div>
            
            <div className="flex justify-center mt-8">
              <Button
                onClick={() => setShowTipsDialog(true)}
                size="lg"
                className="text-xl py-6 px-10"
              >
                בחירת אתגר והתחלת העבודה
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Dialog open={showTipsDialog} onOpenChange={setShowTipsDialog}>
        <DialogContent className="w-[70vw] max-w-[70vw] h-[90vh] p-0 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl flex items-center justify-center mx-auto">
          <DialogTitle className="sr-only">טיפים לסדנה</DialogTitle>
          <TipsSection onContinue={handleContinue} />
        </DialogContent>
      </Dialog>
    </BlobBackground>
  );
}
