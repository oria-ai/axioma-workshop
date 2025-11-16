import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Lightbulb, BarChart3, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Leaf, Users, Rocket, Factory, Target, Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Header from "@/components/Header";
import DiagonalBackground from "@/components/DiagonalBackground";
import Bot2Background from "@/components/Bot2Background";
import AnimatedButton from "@/components/AnimatedButton";
import ChallengeSummary from "@/components/ChallengeSummary";
import ChatInterface from "@/components/ChatInterface";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetOverlay,
  SheetPortal,
} from "@/components/ui/sheet";

interface Message {
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SealQuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="m23.158,9.879h0l-2.158-2.158v-1.721c0-1.654-1.346-3-3-3h-1.721l-2.157-2.157c-1.134-1.133-3.11-1.133-4.243,0l-2.158,2.157h-1.721c-1.654,0-3,1.346-3,3v1.721l-2.158,2.158c-1.168,1.17-1.168,3.072,0,4.242l2.158,2.158v1.721c0,1.654,1.346,3,3,3h1.721l2.157,2.157c.567.566,1.32.879,2.122.879s1.555-.312,2.121-.879l2.158-2.157h1.721c1.654,0,3-1.346,3-3v-1.721l2.158-2.158c1.168-1.17,1.168-3.072,0-4.242Zm-1.415,2.828l-2.451,2.451c-.188.188-.293.441-.293.707v2.135c0,.552-.449,1-1,1h-2.135c-.265,0-.52.105-.707.293l-2.451,2.45c-.377.379-1.036.379-1.414,0l-2.451-2.45c-.188-.188-.442-.293-.707-.293h-2.135c-.551,0-1-.448-1-1v-2.135c0-.266-.105-.52-.293-.707l-2.45-2.451c-.39-.39-.39-1.024,0-1.414l2.451-2.451c.188-.188.293-.441.293-.707v-2.135c0-.552.449-1,1-1h2.135c.265,0,.52-.105.707-.293l2.451-2.45c.377-.379,1.036-.379,1.414,0l2.451,2.45c.188.188.442.293.707.293h2.135c.551,0,1,.448,1,1v2.135c0,.266.105.52.293.707l2.45,2.451c.39.39.39,1.024,0,1.414Zm-6.791-3.242c.223,1.272-.382,2.543-1.506,3.164-.188.103-.447.563-.447.876v.495c0,.553-.448,1-1,1s-1-.447-1-1v-.495c0-1.033.637-2.163,1.481-2.628.29-.159.595-.535.502-1.066-.069-.392-.402-.725-.793-.793-.306-.057-.602.021-.832.216-.228.19-.358.47-.358.767,0,.553-.448,1-1,1s-1-.447-1-1c0-.889.391-1.727,1.072-2.299.68-.572,1.578-.814,2.463-.653,1.209.211,2.204,1.205,2.417,2.417Zm-1.453,8.035c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Z"/>
  </svg>
);

const ChatbotSpeechBubbleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="m22.5,9h-.5v-1c0-2.757-2.243-5-5-5h-4V1c0-.552-.447-1-1-1s-1,.448-1,1v2h-4c-2.757,0-5,2.243-5,5v1h-.5c-.827,0-1.5.673-1.5,1.5v3c0,.827.673,1.5,1.5,1.5h.5v1c0,2.757,2.243,5,5,5h7.697l3.963,2.642c.36.24.775.361,1.191.361.348,0,.696-.084,1.015-.255.699-.375,1.134-1.1,1.134-1.894v-6.855h.5c.827,0,1.5-.673,1.5-1.5v-3c0-.827-.673-1.5-1.5-1.5Zm-2.5,12.855c0,.022,0,.089-.078.13-.08.043-.136.004-.152-.007l-4.215-2.81c-.164-.109-.357-.168-.555-.168H7c-1.654,0-3-1.346-3-3v-8c0-1.654,1.346-3,3-3h10c1.654,0,3,1.346,3,3v13.855ZM7,9.5c0-.828.672-1.5,1.5-1.5s1.5.672,1.5,1.5-.672,1.5-1.5,1.5-1.5-.672-1.5-1.5Zm10,0c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Zm-.153,4.695c.294.468.152,1.085-.315,1.378-1.037.651-2.666,1.427-4.531,1.427s-3.494-.776-4.531-1.427c-.468-.293-.609-.911-.315-1.378.294-.467.911-.609,1.378-.316.815.512,2.079,1.121,3.469,1.121s2.653-.609,3.469-1.121c.466-.294,1.085-.152,1.378.316Z"/>
  </svg>
);

const BOT_BACKGROUNDS = {
  question: "/half_light.jpg",
  creativity: "",
  decision: "",
  refinement: ""
};

interface ChatInterfaceProps {
  botType: "question" | "creativity" | "decision" | "refinement";
  initialMessage?: string;
  challenge: { title: string, description: string, ask?: string };
  onComplete?: (messages: Message[]) => void;
  className?: string;
}


export default function Process() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [challenge, setChallenge] = useState({
    title: "הגדירו את האתגר",
    description: "אנא הגדירו את האתגר בעמוד הקודם.",
    ask: ""
  });
  
  // Add state to track if the current bot has a conclusion
  const [hasConclusion, setHasConclusion] = useState(false);
  
  // Add state to track if the input is visible
  const [isInputVisible, setIsInputVisible] = useState(true);
  
  const getBotParam = useCallback(() => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('bot');
  }, [location.search]);
  
  const getInitialStep = () => {
    const botParam = getBotParam();
    switch(botParam) {
      case 'creativity': return 1;
      case 'decision': return 2;
      case 'refinement': return 3;
      default: return 0;
    }
  };
  
  const [currentStep, setCurrentStep] = useState(getInitialStep());
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  
  const botSteps = [
    { id: 0, name: "ניתוח הבעיה", path: "/process", image: "/1.png" },
    { id: 1, name: "פריצת גבולות", path: "/process?bot=creativity", image: "/2.png" },
    { id: 2, name: "ניסויים וקסמים", path: "/process?bot=decision", image: "/3.png" },
    { id: 3, name: "סיפורים קצרים", path: "/process?bot=refinement", image: "/4.png" },
    { id: 4, name: "שופטת", path: "/summary", image: "/5.png" }
  ];
  
  useEffect(() => {
    const newStep = getInitialStep();
    setCurrentStep(newStep);
    
    const botParam = getBotParam();
    const botType = botParam || 'question';
    
    const savedChallenge = localStorage.getItem("ideaIncubatorChallenge");
    if (!savedChallenge) {
      navigate("/challenge");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, navigate]);
  
  // Add useEffect to check for conclusion when bot type changes
  useEffect(() => {
    const botParam = getBotParam();
    const botType = botParam || 'question';
    const conclusionKey = `ideaIncubator_${botType}_conclusion`;
    
    // Check if there's a conclusion with content
    const checkConclusion = () => {
      const savedConclusion = localStorage.getItem(conclusionKey);
      if (savedConclusion) {
        try {
          const parsedConclusion = JSON.parse(savedConclusion);
          const hasContent = parsedConclusion.content && parsedConclusion.content.trim() !== "";
          setHasConclusion(hasContent);
        } catch (error) {
          setHasConclusion(false);
        }
      } else {
        setHasConclusion(false);
      }
    };
    
    // Check initially
    checkConclusion();
    
    // Set up event listener for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === conclusionKey) {
        checkConclusion();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event listener for conclusion updates from ChatInterface
    const handleConclusionUpdate = () => {
      checkConclusion();
    };
    
    window.addEventListener('conclusionUpdated', handleConclusionUpdate);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('conclusionUpdated', handleConclusionUpdate);
    };
  }, [getBotParam]);
  
  
  useEffect(() => {
    const savedChallenge = localStorage.getItem("ideaIncubatorChallenge");
    if (savedChallenge) {
      setChallenge(JSON.parse(savedChallenge));
    } else {
      navigate("/challenge");
    }
  }, [navigate]);
  
  const steps = [
    {
      id: 0,
      title: "המומחית לניתוח הבעיה",
      header: "ניתוח הבעיה",
      description: "אני מומחית לאפיון וזיהוי בעיות שורש ארגוניות. אני כאן כדי לעזור לכם לזהות ולזקק את האתגר שאתם רוצים לטפל בו ולהגיע לשורש של הבעיה",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/m1.png" alt="חכם" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "question" as const,
      initialMessage: `מוכנים לצאת לדרך? אני כאן כדי לעזור לכם לזהות את הבעיה, לפרק אותה לחלקים קטנים ולהגיע לשורש שלה. בואו נתחיל לדבר על האתגר שבחרתם. יחד נפרק אותו לגורמים, נזהה את השורש האמיתי ונכין את הקרקע לפתרון. 
      
מוכנים להתחיל?`,
      primaryColor: "#88cbff",
      backgroundImage: BOT_BACKGROUNDS.question
    },
    {
      id: 1,
      title: "המומחה לפריצת גבולות",
      header: "המומחה לפריצת גבולות",
      description: "אין מכשול שאני לא יכול לעקוף, אין בעיה שאין לה פתרון. אני מסתגל לכל מצב, חושב אחרת, ומוצא דרכים חכמות וישימות גם כשנראה שאין דרך.",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/m2.png" alt="המומחה לפריצת גבולות" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "creativity" as const,
      initialMessage: `זה הרגע לשבור מוסכמות ולפתוח את הראש. אין מגבלות ואין חוקים - כל רעיון, אפילו הכי פרוע, יכול להוביל לפתרון מבריק. בואו ניתן לדמיון להשתולל!
      
מוכנים לשמוע על כמה כיוונים יצירתיים לפתרון?
`,
      primaryColor: "#88cbff",
      secondaryColor: "#88cbff"
    },
    {
      id: 2,
      title: "המומחה לניסויים וקסמים",
      header: "המומחה לניסויים וקסמים",
      description: "אומנם אני נראה תמים, אבל כשזה מגיע לפיילוט המשנה משתנה. אני בונה גרסה ראשונית לבחינת הפתרונות, בודק, משפר, ומתקדם צעד אחר צעד עד שייצאו מים מן הסלע.",
      additionalInfo: "תוצר סופי - MVP",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/m3.png" alt="המומחה לניסויים וקסמים" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "decision" as const,
      initialMessage: `עכשיו מגיע החלק הכיפי - הופכים רעיונות למשהו מוחשי. לא צריך משהו מושלם, רק מודל קטן ומהיר שימחיש איך הפתרון שלכם עובד - נהפוך את הרעיון לשרטוט, סיפור מצחיק או כל דבר שיוכל להראות איך הוא עובד. 
      
מוכנים?
`,
      primaryColor: "#FA7B17",
      secondaryColor: "#FFF1E6"
    },
    {
      id: 3,
      title: "המומחית לסיפורים קצרים",
      header: "המומחית לסיפורים קצרים",
      description: "אני לא שואלת הרבה, אבל מספרת סיפורים מעולה, אני כאן לבנות סטוריטלינג שיהפוך את הרעיון שלכם למסע שמשאיר חותם ורתם כל שותף וממשק בדרך.",
      additionalInfo: "תוצר סופי - סיכום מוכן לעריכת מצגת בGAMMA",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/m4.png" alt="המומחית לסיפורים קצרים" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "refinement" as const,
      initialMessage: `הפתרון שלכם מדהים. בואו נבנה יחד נאום מנצח שיספר את הסיפור כולו בכמה שניות. תחשבו שאתם מדברים עם מישהו, ונותנים לו בדיוק את מה שהוא צריך כדי להבין הכל.

שנתחיל?      `,
      primaryColor: "#24B5C9",
      secondaryColor: "#E6F7FA"
    },
  ];
  
  // Add a function to rebuild system message for the next bot
  const rebuildSystemMessageForBot = async (botType: "question" | "creativity" | "decision" | "refinement") => {
    try {
      // First check if we have a saved chat
      const storageKey = `ideaIncubator_${botType}_chat`;
      const savedChat = localStorage.getItem(storageKey);
      
      if (!savedChat) return; // No saved chat to update
      
      // Get the appropriate bot personality definition
      const botPersonality = {
        question: {
          name: "חכם",
          promptFile: "/questionbot.txt",
        },
        creativity: {
          name: "פריצת גבולות",
          promptFile: "/creativitybot.txt",
        },
        decision: {
          name: "תם",
          promptFile: "/decisionbot.txt",
        },
        refinement: {
          name: "סיפורים קצרים",
          promptFile: "/refinementbot.txt",
        },
      };
      
      // Load the base system prompt from file
      const response = await fetch(botPersonality[botType].promptFile);
      if (!response.ok) {
        throw new Error(`Failed to load system prompt: ${response.status}`);
      }
      
      const promptText = await response.text();
      let systemContent = promptText;
      
      // Add appropriate conclusions based on bot type
      if (botType === 'creativity') {
        // Add question bot's conclusion
        const questionConclusionKey = 'ideaIncubator_question_conclusion';
        const savedQuestionConclusion = localStorage.getItem(questionConclusionKey);
        
        if (savedQuestionConclusion) {
          try {
            const parsedConclusion = JSON.parse(savedQuestionConclusion);
            if (parsedConclusion.content && parsedConclusion.content.trim() !== "") {
              systemContent += `\n\nPrevious Bot's Conclusion (חכם): ${parsedConclusion.content}`;
              // Add the reminder message
              systemContent += `\n\nזכור להתייחס לבעיות המפורטות בסיכום זה בהצעת הפתרונות. הן ברשימת הפתרונות הראשוניים (משפט התיאור של הפתרון צריך להיות מנוסח בהתייחס לפירוט הבעיה), והן בהמשך`;
            }
          } catch (error) {
            console.error('Error parsing question conclusion:', error);
          }
        }
      } else if (botType === 'decision') {
        // Add creativity bot's conclusion
        const creativityConclusionKey = 'ideaIncubator_creativity_conclusion';
        const savedCreativityConclusion = localStorage.getItem(creativityConclusionKey);
        
        if (savedCreativityConclusion) {
          try {
            const parsedConclusion = JSON.parse(savedCreativityConclusion);
            if (parsedConclusion.content && parsedConclusion.content.trim() !== "") {
              systemContent += `\n\nPrevious Bot's Conclusion (פריצת גבולות): ${parsedConclusion.content}`;
              // Add guidance line
              systemContent += `\n\nעליך לבנות את הפיילוט על בסיס הפתרון המתואר למעלה`;
            }
          } catch (error) {
            console.error('Error parsing creativity conclusion:', error);
          }
        }
      } else if (botType === 'refinement') {
        // Add all previous bots' conclusions
        const botTypes = ['question', 'creativity', 'decision'];
        const botLabels = ['סיכום חכם - אפיון הבעיה', 'סיכום פריצת גבולות - בחירת פתרון', 'סיכוםניסויים וקסמים- תיאור MVP'];
        
        for (let i = 0; i < botTypes.length; i++) {
          const conclusionKey = `ideaIncubator_${botTypes[i]}_conclusion`;
          const savedConclusion = localStorage.getItem(conclusionKey);
          
          if (savedConclusion) {
            try {
              const parsedConclusion = JSON.parse(savedConclusion);
              if (parsedConclusion.content && parsedConclusion.content.trim() !== "") {
                systemContent += `\n\n${botLabels[i]}:\n${parsedConclusion.content}`;
              }
            } catch (error) {
              console.error(`Error parsing ${botTypes[i]} conclusion:`, error);
            }
          }
        }
        
        // Add guidance line for refinement bot
        systemContent += `\n\nעליך לייצר פיץ' על בסיס הסיכומים המצורפים מעלה - תיאור הבעיה, תיאור הפתרון ותיאור הפיילוט`;
      }
      
      // Create new system message with updated content
      const newSystemMessage = { 
        role: 'system', 
        content: systemContent
      };
      
      // Parse the saved chat data
      const parsedData = JSON.parse(savedChat);
      
      // Update the system message
      parsedData.systemMessage = newSystemMessage;
      
      // Save back to localStorage
      localStorage.setItem(storageKey, JSON.stringify(parsedData));
      
      console.log(`Successfully refreshed system message for ${botType}`);
    } catch (error) {
      console.error(`Error refreshing system message for ${botType}:`, error);
    }
  };
  
  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps(prev => [...prev, currentStep]);
      }
      
      const nextBotType = steps[currentStep + 1].botType;
      
      // Rebuild system message for the next bot before navigating
      try {
        await rebuildSystemMessageForBot(nextBotType);
      } catch (error) {
        console.error(`Error rebuilding system message for ${nextBotType}:`, error);
      }
      
      if (nextBotType === 'question') {
        navigate("/process");
      } else {
        navigate(`/process?bot=${nextBotType}`);
      }
    } else {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps(prev => [...prev, currentStep]);
      }
      
      navigate("/summary");
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      const prevBotType = steps[currentStep - 1].botType;
      if (prevBotType === 'question') {
        navigate("/process");
      } else {
        navigate(`/process?bot=${prevBotType}`);
      }
    } else {
      navigate("/challenge");
    }
  };
  
  const currentStepData = steps[currentStep];
  
  const getChallengeIcon = (title: string): ReactNode => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes("קיימות") || titleLower.includes("סביבתית")) {
      return <Leaf size={24} />;
    } else if (titleLower.includes("לקוח")) {
      return <Users size={24} />;
    } else if (titleLower.includes("חדשנות") || titleLower.includes("מוצרים")) {
      return <Rocket size={24} />;
    } else if (titleLower.includes("ייצור") || titleLower.includes("תהליכי")) {
      return <Factory size={24} />;
    }
    return <Target size={24} />;
  };
  
  const BackgroundComponent = DiagonalBackground;
  
  return (
    <div className="min-h-screen relative" dir="rtl">
      {/* Background image - always full opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg2.png')" }}
      />
      
      <div className="relative z-10">
        {/* Header with bot navigation */}
        <header 
          className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-4 md:px-6 py-3"
        >
        <div className="flex items-center justify-between h-full gap-4 md:gap-8 ltr">
          {/* Mobile burger menu on the left */}
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 md:hidden fixed right-1 top-24 z-40 rounded-full bg-white shadow-md hover:bg-gray-50"
                  aria-label="תפריט בוטים"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetPortal>
                <SheetOverlay className="bg-transparent" />
                <SheetContent side="right" className="w-[300px] p-6 overflow-y-auto">
                  <h3 className="text-lg font-bold mb-6">בוטים למסע החדשנות</h3>
                  <div className="space-y-4">
                  {botSteps.map((bot) => (
                    <button
                      key={bot.id}
                      onClick={() => {
                        if (bot.id === 4) {
                          navigate(bot.path);
                        } else if (bot.id === 0) {
                          navigate("/process");
                        } else {
                          navigate(`/process?bot=${['creativity', 'decision', 'refinement'][bot.id - 1]}`);
                        }
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-between gap-3 w-full p-3 rounded-lg transition-all ${
                        currentStep === bot.id
                          ? 'bg-[#3EB29F]/10 border-2 border-[#3EB29F]'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className={`font-medium text-right ${currentStep === bot.id ? 'text-[#3EB29F]' : 'text-gray-700'}`}>
                        {bot.name}
                      </span>
                      <div className={`w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ${currentStep === bot.id ? 'ring-2 ring-[#3EB29F] ring-offset-2' : ''}`}>
                        <img 
                          src={bot.image} 
                          alt={bot.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </button>
                  ))}
                  </div>
                </SheetContent>
              </SheetPortal>
            </Sheet>
          )}

          {/* Empty space on desktop, nothing on mobile */}
          {!isMobile && <div className="w-[200px]"></div>}

          {/* Bot navigation in the center - desktop only */}
          <div className="hidden md:flex items-center gap-4 absolute left-1/2 transform -translate-x-1/2">
            {/* 5th bot - Conclusion/Summary */}
            <div className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img 
                  src="/5.png" 
                  alt="שופטת"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[10px] font-medium text-gray-700 whitespace-nowrap">שופטת</span>
            </div>

            {/* Separator */}
            <div className="h-10 w-px bg-gray-300 mx-1" />
            
            {/* First 4 bots in reverse order for RTL display */}
            {[...botSteps.slice(0, 4)].reverse().map((bot) => (
              <div
                key={bot.id}
                className={`flex flex-col items-center gap-1 transition-all ${
                  currentStep === bot.id
                    ? 'opacity-100'
                    : 'opacity-70'
                }`}
              >
                <div className={`w-10 h-10 rounded-full overflow-hidden ${currentStep === bot.id ? 'ring-2 ring-[#3EB29F] ring-offset-1' : ''}`}>
                  <img 
                    src={bot.image} 
                    alt={bot.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[10px] font-medium text-gray-700 whitespace-nowrap">{bot.name}</span>
              </div>
            ))}
          </div>

          {/* Logos - responsive positioning */}
          {isMobile ? (
            <>
              {/* Mobile: Split logos to opposite sides */}
              <img 
                src="/maarach.png" 
                alt="המערך הדיגיטל הלאומי" 
                className="h-10 w-auto cursor-pointer md:hidden order-first"
                onClick={() => navigate('/')}
              />
              <h1 className="text-xl font-bold text-gray-700 md:hidden">המסע לפתרון אתגרים</h1>
              <img 
                src="/isra_ractangle.png" 
                alt="ישראל דיגיטלית" 
                className="h-10 w-auto cursor-pointer md:hidden"
                onClick={() => navigate('/')}
              />
            </>
          ) : (
            /* Desktop: Both logos on the right */
            <div className="flex items-center gap-4">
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
      
      <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
        <div className={`flex-1 p-6 overflow-x-hidden ${isMobile ? 'pt-16' : ''}`}>
      <div className="container flex flex-col rtl">
        <div className="flex flex-col md:flex-row gap-8 pt">
          {/* On mobile: Chat first, then challenge. On desktop: challenge first */}
          <div className={`${isMobile ? 'order-2' : 'order-1'} md:w-1/4`}>
            <div className="space-y-6">
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-3">האתגר הנבחר</h3>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ChallengeSummary
                    title={challenge.title}
                    description={challenge.description}
                    titleClassName="text-lg font-bold"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Chat content - comes first on mobile */}
          <div className={`${isMobile ? 'order-1' : 'order-2'} md:w-3/4 flex flex-col`}>
            <Header 
              title={currentStepData.title} 
              className="py-3 [&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-[#555AE0]" 
            />
            
            <div className="flex justify-center mb-4">
              <p className="text-center max-w-2xl font-medium text-gray-700">
                {currentStepData.description}
              </p>
            </div>
            
            <div className="flex-grow mb-4">
              <ChatInterface
                botType={currentStepData.botType}
                initialMessage={currentStepData.initialMessage}
                challenge={challenge}
                className="h-[400px] max-h-[80vh] transition-all duration-300"
                onNextStep={handleNext}
                onInputVisibilityChange={setIsInputVisible}
              />
            </div>
            
            <div className="flex justify-between mt-auto py-4">
              <AnimatedButton
                variant="secondary"
                onClick={handleBack}
                icon={<ArrowRight size={18} />}
                className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all"
              >
                חזרה
              </AnimatedButton>
              
              {hasConclusion && isInputVisible && (
                <AnimatedButton
                  onClick={handleNext}
                  icon={currentStep === steps.length - 1 ? <CheckCircle2 size={18} /> : <ArrowLeft size={18} />}
                  iconPosition="right"
                  className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all"
                >
                  {currentStep === steps.length - 1 ? "לסיכום" : "השלב הבא"}
                </AnimatedButton>
              )}
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>
      
      <SiteFooter />
      </div>
    </div>
  );
}
