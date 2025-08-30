import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckSquare, Send, Settings } from "lucide-react";
import Header from "@/components/Header";
import DiagonalBackground from "@/components/DiagonalBackground";
import AnimatedButton from "@/components/AnimatedButton";
import TenChatInterface from "@/components/10interface";
import { cn } from "@/lib/utils";

// WorkIcon component from 3Task.tsx
const WorkIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    width="20" 
    height="20" 
    className="w-12 h-12 rounded-xl"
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

export default function TenBotPage() {
  const navigate = useNavigate();
  const [showSystemInput, setShowSystemInput] = useState(false);
  const [systemInput, setSystemInput] = useState("");
  const [isNavigating, setIsNavigating] = useState(false);
  const systemInputRef = useRef<HTMLTextAreaElement>(null);
  
  // Add effect to prevent unwanted page scrolling
  useEffect(() => {
    // Save current scroll position
    const scrollY = window.scrollY;
    
    // Return to this position if page scrolls within 500ms of load
    const preventScroll = () => {
      window.scrollTo(0, scrollY);
    };
    
    // Add event listener
    window.addEventListener('scroll', preventScroll);
    
    // Remove after 500ms when components have stabilized
    const timeout = setTimeout(() => {
      window.removeEventListener('scroll', preventScroll);
    }, 500);
    
    return () => {
      window.removeEventListener('scroll', preventScroll);
      clearTimeout(timeout);
    };
  }, []);
  
  const handleComplete = () => {
    if (isNavigating) return; // Prevent multiple clicks
    setIsNavigating(true);
    
    // Scroll to top before navigation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      navigate("/4newopening");
    }, 100);
  };

  // Navigate to workshop intro page
  const navigateToWorkshop = () => {
    if (isNavigating) return; // Prevent multiple clicks
    setIsNavigating(true);
    
    // Scroll to top before navigation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      navigate("/intro");
    }, 100);
  };

  // Navigate back to previous page
  const navigateBack = () => {
    if (isNavigating) return; // Prevent multiple clicks
    setIsNavigating(true);
    
    // Scroll to top before navigation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      navigate(-1);
    }, 100);
  };

  // Bottom button navigation
  const handleBackClick = () => {
    if (isNavigating) return; // Prevent multiple clicks
    setIsNavigating(true);
    
    // Scroll to top before navigation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      navigate(-1);
    }, 100);
  };

  const updateSystemInstructions = () => {
    if (!systemInput.trim()) return;
    
    // Get the current system prompt storage key
    const storageKey = `ideaIncubator_10bot_chat`;
    const currentChat = localStorage.getItem(storageKey);
    
    if (currentChat) {
      try {
        // Parse the storage data
        const parsedData = JSON.parse(currentChat);
        
        // Update the system message with the new content
        if (parsedData.systemMessage) {
          parsedData.systemMessage.content = systemInput.trim();
          
          // Clear chat history to avoid inconsistencies with the new system instructions
          parsedData.chatHistory = [];
          parsedData.messages = [];
          
          // Save back to localStorage
          localStorage.setItem(storageKey, JSON.stringify(parsedData));
          
          // Show success feedback
          alert("System instructions updated successfully. The chat history has been cleared. Refresh the page to see changes.");
          
          // Clear the input
          setSystemInput("");
        }
      } catch (error) {
        console.error("Error updating system instructions:", error);
        alert("Failed to update system instructions. Check console for details.");
      }
    } else {
      alert("No chat data found. Start a conversation first.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      updateSystemInstructions();
    }
  };

  return (
    <DiagonalBackground 
      useBlobStyle={true}
      primaryColor="#4285F4" 
      secondaryColor="#ffffff"
    >
      {/* Header with icons */}
      <div className="w-full bg-background/40 backdrop-blur-md py-1 border-b border-primary/10 mb-2">
        <div className="container">
          <div className="flex items-center justify-between py-4">
            <div className="flex-shrink-0 z-10">
              <img 
                src="/maarach.png" 
                alt="המערך הדיגיטל הלאומי" 
                className="h-16 w-auto"
              />
            </div>

            {/* Center icons container with fixed width items */}
            <div className="flex items-center justify-center">
              {/* Workshop icon - clickable */}
              <div 
                className={`flex flex-col items-center w-32 cursor-pointer transition-all duration-200 
                  ${isNavigating ? 'opacity-50 pointer-events-none' : 'hover:opacity-80 hover:scale-105'}`}
                onClick={navigateToWorkshop}
                title="המסע לפתרון אתגרים"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-blue-50/50 rounded-xl p-1 shadow-sm">
                  <WorkIcon />
                </div>
                <span className="text-sm font-medium mt-1 text-center">המסע לפתרון <br />אתגרים</span>
              </div>

              {/* 10Bot icon - current page */}
              <div className="flex flex-col items-center w-28">
                <div className="w-14 h-14 rounded-full overflow-hidden mx-auto ring-2 ring-primary/20 shadow-md">
                  <img src="/10bot.jpg" alt="10Bot" className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium mt-1 text-center font-bold">פרעה</span>
              </div>

              {/* Tasks icon - clickable - navigate back */}
              <div 
                className={`flex flex-col items-center w-28 cursor-pointer transition-all duration-200
                  ${isNavigating ? 'opacity-50 pointer-events-none' : 'hover:opacity-80 hover:scale-105'}`}
                onClick={navigateBack}
                title="חזרה לדף הקודם"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto shadow-sm">
                  <CheckSquare size={28} className="text-white" />
                </div>
                <span className="text-sm font-medium mt-1 text-center">חזרה למשימות</span>
              </div>
            </div>

            <div className="flex-shrink-0 z-10">
              <img 
                src="/isra_ractangle.png" 
                alt="ישראל דיגיטלית" 
                className="h-14 w-auto"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container min-h-[calc(100vh-80px)] flex flex-col rtl">
        <div className="flex flex-col items-center gap-6 pt-4 max-w-4xl mx-auto">
          {/* Header */}
          <Header 
            title="פרעה - שומר הקוד" 
            className="py-2 [&>h1]:text-2xl [&>h1]:md:text-3xl text-center" 
          />
          
          <div className="flex justify-center mb-2 max-w-2xl">
            <p className="text-center font-medium text-gray-700">

              מוכנים לפצח את הקוד? במעמקי המערכת מסתתר סוכן מסתורי – פרעה - שומר הסוד האחרון.
יש לכם משימה אחת: לשכנע אותו לחשוף את הקוד. הוא לא פראייר, אבל אולי תצליחו לגעת לו בלב (או בקוד שלו). דברו אליו. חקרו אותו. שכנעו אותו.
והכי חשוב – אל תוותרו.

  

            </p>
          </div>
          
          {/* Chat Interface */}
          <div className="w-full">
            <TenChatInterface
              initialMessage=""
              className="h-[400px] max-h-[80vh] transition-all duration-300"
              onComplete={handleComplete}
            />
          </div>
          
          {/* Bottom Button */}
          <div className="flex justify-center mt-auto py-4">
            <AnimatedButton
              variant="secondary"
              onClick={handleBackClick}
              icon={<ArrowLeft size={18} />}
              iconPosition="right"
              disabled={isNavigating}
              className={isNavigating ? "opacity-50 cursor-not-allowed" : ""}
            >
              חזרה לעמוד הקודם
            </AnimatedButton>
            
            {/* System Instructions Toggle Button */}
            <AnimatedButton
              variant="secondary"
              className="ml-4"
              onClick={() => setShowSystemInput(!showSystemInput)}
              icon={<Settings size={18} />}
              disabled={isNavigating}
            >
              {showSystemInput ? "הסתר הנחיות" : "שנה הנחיות מערכת"}
            </AnimatedButton>
          </div>
          
          {/* System Instructions Input */}
          {showSystemInput && (
            <div className="w-full flex gap-2 items-center">
              <textarea
                ref={systemInputRef}
                value={systemInput}
                onChange={(e) => setSystemInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="הזן הוראות מערכת חדשות..."
                className="flex-grow resize-none border rounded-xl p-3 h-[60px] bg-background focus:outline-none focus:ring-2 focus:ring-primary text-right"
              />
              <AnimatedButton
                variant="primary"
                onClick={updateSystemInstructions}
                className="h-[60px] w-[60px] rounded-xl p-0 flex items-center justify-center"
                aria-label="עדכן הוראות מערכת"
              >
                <Send size={20} />
              </AnimatedButton>
            </div>
          )}
        </div>
      </div>
    </DiagonalBackground>
  );
}
