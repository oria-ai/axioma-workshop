import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import SiteFooter from "@/components/SiteFooter";
import useEmblaCarousel from "embla-carousel-react";
import { TaskHeader, TaskSidebar, TaskIntroScreen, TaskCarouselSection, AiPartnerScreen, MobileTaskSidebar, MobileTaskHeader } from "@/components/task";
import { TASKS, TASK_INSTRUCTIONS } from "@/data/taskContent";

type ScreenStage = 'bridge' | 'intro' | 'carousel';

const getInitialStage = (taskId: string): ScreenStage => (
  taskId === "1" ? 'bridge' : 'intro'
);

export default function Task() {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const isMobile = useIsMobile();
  const validTaskId = taskId && TASKS[taskId] ? taskId : "1";
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [expandedTask, setExpandedTask] = useState<string>("");
  const [emblaApi, setEmblaApi] = useState<ReturnType<typeof useEmblaCarousel>[1]>(undefined);
  const [screenStage, setScreenStage] = useState<ScreenStage>(() => getInitialStage(validTaskId));
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('completedTasks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const { toast } = useToast();
  const currentTask = TASKS[validTaskId];
  const taskInstructions = TASK_INSTRUCTIONS[validTaskId] || TASK_INSTRUCTIONS["1"];
  
  useEffect(() => {
    setScreenStage(getInitialStage(validTaskId));
    setCurrentCardIndex(0);
  }, [validTaskId]);
  
  useEffect(() => {
    setExpandedTask(validTaskId);
  }, [validTaskId]);
  
  useEffect(() => {
    const handleCardChange = (event: CustomEvent) => {
      setCurrentCardIndex(event.detail.currentSlide);
    };
    
    window.addEventListener('instructionCardChange', handleCardChange as EventListener);
    
    return () => {
      window.removeEventListener('instructionCardChange', handleCardChange as EventListener);
    };
  }, []);
  
  useEffect(() => {
    localStorage.setItem('completedTasks', JSON.stringify(Array.from(completedTasks)));
  }, [completedTasks]);

  const handleNextTask = () => {
    setCompletedTasks(prev => new Set(prev).add(validTaskId));
    
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    const nextTask = Number(validTaskId) + 1;
    if (nextTask <= 6) {
      navigate(`/task/${nextTask}`);
    } else {
      navigate('/intro');
    }
  };

  const handleDownload = (fileUrl: string) => {
    // Open Google Drive folder in new tab
    window.open(fileUrl, '_blank');
          
          toast({
      title: "פתיחת תיקייה",
      description: "התיקייה נפתחה בטאב חדש",
            variant: "default",
          });
  };

  const getNextButtonText = () => {
    const numTaskId = Number(validTaskId);
    if (numTaskId >= 6) {
      return "למסע פיצוח האתגרים";
    }
    return "למשימה הבאה";
  };

  const handleTaskHeaderClick = (taskId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setExpandedTask(expandedTask === taskId ? '' : taskId);
  };

  const handleTaskSelect = (taskId: string) => {
    navigate(`/task/${taskId}`);
  };

  const carouselCards = taskInstructions.slice(1);

  return (
    <div 
      className="min-h-screen relative" 
      dir="rtl"
    >
      {/* Background image - always full opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/task.png')" }}
      />
      {/* White overlay for bridge and carousel - makes bg brighter without changing opacity */}
      {(screenStage === 'bridge' || screenStage === 'carousel') && (
        <div className="absolute inset-0 bg-white/75 transition-opacity duration-300" />
      )}
      
      <div className="relative z-10">
        {isMobile ? (
          <MobileTaskHeader />
        ) : (
          <TaskHeader taskTitle={screenStage === 'bridge' ? "MyDeskAI" : currentTask.title} />
        )}

        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
          {isMobile ? (
            <MobileTaskSidebar
              validTaskId={validTaskId}
              expandedTask={expandedTask}
              completedTasks={completedTasks}
              onTaskHeaderClick={handleTaskHeaderClick}
              onTaskSelect={handleTaskSelect}
              onNavigateToIntro={() => navigate('/intro')}
            />
          ) : (
            <TaskSidebar
              validTaskId={validTaskId}
              expandedTask={expandedTask}
              completedTasks={completedTasks}
              onTaskHeaderClick={handleTaskHeaderClick}
              onTaskSelect={handleTaskSelect}
              onNavigateToIntro={() => navigate('/intro')}
            />
          )}
      
          <div className={`flex-1 p-6 overflow-x-hidden ${isMobile ? 'pt-16' : ''}`}>
            {screenStage === 'bridge' ? (
              <AiPartnerScreen 
                onContinue={() => navigate('/task/2')} 
                nextButtonText={getNextButtonText()}
              />
            ) : screenStage === 'intro' ? (
              <TaskIntroScreen
                taskId={validTaskId}
                onContinue={() => setScreenStage('carousel')}
              />
            ) : (
              <TaskCarouselSection
                taskId={validTaskId}
                carouselCards={carouselCards}
                currentCardIndex={currentCardIndex}
                    emblaApiRef={setEmblaApi}
                    onSlideChange={setCurrentCardIndex}
                    onDownload={handleDownload}
                    currentTaskFileUrl={currentTask.fileUrl}
                onNextTask={handleNextTask}
                getNextButtonText={getNextButtonText}
              />
            )}
        </div>
      </div>
      
        <SiteFooter />
        </div>
      </div>
  );
}
