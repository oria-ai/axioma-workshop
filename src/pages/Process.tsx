import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Lightbulb, BarChart3, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Leaf, Users, Rocket, Factory, Target } from "lucide-react";
import Header from "@/components/Header";
import DiagonalBackground from "@/components/DiagonalBackground";
import Bot2Background from "@/components/Bot2Background";
import AnimatedButton from "@/components/AnimatedButton";
import ChallengeSummary from "@/components/ChallengeSummary";
import ChatInterface from "@/components/ChatInterface";
import SiteHeader, { Step } from "@/components/SiteHeader";
import { motion } from "framer-motion";
import { ReactNode } from "react";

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
  question: "/lovable-uploads/4c6e472d-d058-4cf9-b43e-c429a5014e12.png",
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

// Extend the Step interface to include the icon property
interface ExtendedStep extends Step {
  icon?: ReactNode;
  visited?: boolean;
}

export default function Process() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [challenge, setChallenge] = useState({
    title: "הגדירו את האתגר",
    description: "אנא הגדירו את האתגר בעמוד הקודם.",
    ask: ""
  });
  
  // Add state to track if the current bot has a conclusion
  const [hasConclusion, setHasConclusion] = useState(false);
  
  // Add state to track if the input is visible
  const [isInputVisible, setIsInputVisible] = useState(true);
  
  const getBotParam = () => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('bot');
  };
  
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
  
  // Determine which steps have been visited
  const getApplicationSteps = () => {
    return [
      { id: 1, name: "הסבר", path: "/intro", visited: true },
      { id: 2, name: "האתגר", path: "/challenge", visited: true },
      { id: 3, name: "חכמה", path: "/process", icon: <img src="/smart.webp" alt="חכם" className="w-10 h-10 rounded-full object-cover" />, visited: currentStep >= 0 || completedSteps.includes(0) },
      { id: 4, name: "רשע", path: "/process?bot=creativity", icon: <img src="/evil.webp" alt="רשע" className="w-10 h-10 rounded-full object-cover" />, visited: currentStep >= 1 || completedSteps.includes(1) },
      { id: 5, name: "תם", path: "/process?bot=decision", icon: <img src="/tam.webp" alt="תם" className="w-10 h-10 rounded-full object-cover" />, visited: currentStep >= 2 || completedSteps.includes(2) },
      { id: 6, name: "שאינה יודעת לשאול", path: "/process?bot=refinement", icon: <img src="/noask.webp" alt="שאינה יודעת לשאול" className="w-10 h-10 rounded-full object-cover" />, visited: currentStep >= 3 || completedSteps.includes(3) },
      { id: 7, name: "שיפוט", path: "/summary", icon: <img src="/moshe.webp" alt="שאינה יודעת לשאול" className="w-10 h-10 rounded-full object-cover" />, visited: false },    ];
  };
  
  const [applicationSteps, setApplicationSteps] = useState<ExtendedStep[]>(getApplicationSteps());
  
  useEffect(() => {
    const newStep = getInitialStep();
    setCurrentStep(newStep);
    
    const botParam = getBotParam();
    const botType = botParam || 'question';
    
    const savedChallenge = localStorage.getItem("ideaIncubatorChallenge");
    if (!savedChallenge) {
      navigate("/challenge");
    }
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
  
  // Update application steps when current step or completed steps change
  useEffect(() => {
    setApplicationSteps(getApplicationSteps());
  }, [currentStep, completedSteps]);
  
  const currentAppStep = 3 + currentStep;
  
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
      title: "חכמה - מה הבעיה?",
      header: "חכמה",
      description: "אני יודעת לזהות בעיות עוד לפני שידעתם שהם קיימות, אני מתחקרת ויורדת לשורש העניין, שואלת את כל הקושיות ולא עוצרת עד שמגיעה לארץ המובטחת",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/smart.webp" alt="חכם" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "question" as const,
      initialMessage: `שלום, אני אני מומחית לאפיון וזיהוי בעיות שורש ארגוניות . 
אני כאן כדי לעזור לכם לזהות ולזקק את האתגר שאתם רוצים לטפל בו ולהגיע לשורש של הבעיה 
כדי שנוכל להגיע להבנה מדויקת, אקדיש מספר דקות לשאול אתכם על **${challenge.ask || "האתגר שלכם"}.** האם זה זמן שמתאים לכם להתחיל?`,
      primaryColor: "#88cbff",
      backgroundImage: BOT_BACKGROUNDS.question
    },
    {
      id: 1,
      title: "רשע - מה הפתרון?",
      header: "רשע",
      description: "אין מכשול שאני לא יכול לעקוף, אין בעיה שאין לה פתרון. אני מסתגל לכל מצב, חושב אחרת, ומוצא דרכים חכמות גם כשנראה שאין דרך.",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/evil.webp" alt="רשע" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "creativity" as const,
      initialMessage: `יופי, חכמה העבירה לי אפיון מעמיק של האתגר שלכם. עכשיו, נתחיל בגיבוש פתרונות. באיזה כיוון של יצירתיות בפתרונות תרצו להתחיל? 

✔ פתרונות מוכרים ומוכחים – פתרונות שנמצאים בשימוש רחב בעולם העסקי והבנקאי.

✔ פתרונות יצירתיים וחדשניים – רעיונות פורצי דרך שחורגים מהמקובל.

✔ פתרונות בהשראת תחומים אחרים – שימוש בגישות מתחומים שונים כדי להציע פתרון רענן ובלתי צפוי.

✔ פתרונות טכנולוגיים – שימוש בבינה מלאכותית, אוטומציה ודיגיטציה לפתרון הבעיה. 

✔ פתרונות מבוססי שיתוף פעולה – פתרונות הכוללים עבודה עם צוותים, שותפים חיצוניים או קהילות לקידום חדשנות.
`,
      primaryColor: "#88cbff",
      secondaryColor: "#88cbff"
    },
    {
      id: 2,
      title: "תם - מה הפיילוט?",
      header: "תם",
      description: "אומנם אני נראה תמים, אבל כשזה מגיע לפיילוט המשנה משתנה. אני בונה גרסה ראשונית לבחינת הפתרונות, בודק, משפר, ומתקדם צעד אחר צעד עד שייצאו מים מן הסלע.",
      additionalInfo: "תוצר סופי - MVP",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/tam.webp" alt="תם" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "decision" as const,
      initialMessage: "שמח שהגעתם, רשע העביר לי את הפתרון יחד עם ההיגיון מאחוריו. עכשיו הגיע הזמן לבנות תכנית פעולה שתוכיח את הערך שלו בשטח. אז בואו נפרק את הפתרון לשלבים ברורים ונגדיר איך למדוד הצלחה. מוכן להתחיל?",
      primaryColor: "#FA7B17",
      secondaryColor: "#FFF1E6"
    },
    {
      id: 3,
      title: "שאינה יודעת לשאול - מה הסיפור?",
      header: "שאינה יודעת לשאול",
      description: "אני לא שואלת הרבה, אבל מספרת סיפורים מעולה, אני כאן לבנות סטוריטלינג שיהפוך את הרעיון שלכם למסע שמשאיר חותם.",
      additionalInfo: "תוצר סופי - סיכום מוכן לעריכת מצגת בGAMMA",
      icon: <div className="w-full h-full flex items-center justify-center">
              <img src="/noask.webp" alt="שאינה יודעת לשאול" className="w-full h-full object-cover rounded-full" />
            </div>,
      botType: "refinement" as const,
      initialMessage: "יופי! קיבלתי את כל המידע מהשיחות הקודמות – האתגר שזיהיתם עם חכמה, הפתרון שבחרתם עם רשע, ותכנית הפעולה שבניתם עם תם. עכשיו הגיע הזמן להפוך את הכל לסיפור משכנע שיותיר חותם. נתחיל?",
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
          name: "רשע",
          promptFile: "/creativitybot.txt",
        },
        decision: {
          name: "תם",
          promptFile: "/decisionbot.txt",
        },
        refinement: {
          name: "שאינה יודעת לשאול",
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
              systemContent += `\n\nPrevious Bot's Conclusion (רשע): ${parsedConclusion.content}`;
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
        const botLabels = ['סיכום חכם - אפיון הבעיה', 'סיכום רשע - בחירת פתרון', 'סיכום תם - תיאור MVP'];
        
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
    <BackgroundComponent 
      useBlobStyle={true}
      primaryColor={currentStepData.primaryColor} 
      secondaryColor="#ffffff" 
      backgroundImage={currentStepData.backgroundImage}
    >
      <SiteHeader steps={applicationSteps} currentStepId={currentAppStep} />
      
      <div className="container min-h-[calc(100vh-64px)] flex flex-col rtl">
        <div className="flex flex-col md:flex-row gap-8 pt">
          {/* Right side content */}
          <div className="md:w-1/4">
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

          {/* Left side content */}
          <div className="md:w-3/4 flex flex-col">
            <Header 
              title={currentStepData.title} 
              className="py-3 [&>h1]:text-2xl [&>h1]:md:text-3xl" 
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
              >
                חזרה
              </AnimatedButton>
              
              {hasConclusion && isInputVisible && (
                <AnimatedButton
                  onClick={handleNext}
                  icon={currentStep === steps.length - 1 ? <CheckCircle2 size={18} /> : <ArrowLeft size={18} />}
                  iconPosition="right"
                >
                  {currentStep === steps.length - 1 ? "לסיכום" : "השלב הבא"}
                </AnimatedButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </BackgroundComponent>
  );
}
