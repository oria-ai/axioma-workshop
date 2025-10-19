import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import SiteFooter from "@/components/SiteFooter";
import useEmblaCarousel from "embla-carousel-react";
import { TaskHeader, TaskSidebar, TaskIntroScreen, TaskCarouselSection } from "@/components/task";
import { TASKS, TASK_INSTRUCTIONS } from "@/data/taskContent";

export default function Task() {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [expandedTask, setExpandedTask] = useState<string>("");
  const [emblaApi, setEmblaApi] = useState<ReturnType<typeof useEmblaCarousel>[1]>(undefined);
  const [showIntro, setShowIntro] = useState(true);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('completedTasks');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  
  const validTaskId = taskId && TASKS[taskId] ? taskId : "1";
  const { toast } = useToast();
  const currentTask = TASKS[validTaskId];
  const taskInstructions = TASK_INSTRUCTIONS[validTaskId];
  
  useEffect(() => {
    setShowIntro(true);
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
    if (nextTask <= 5) {
      navigate(`/task/${nextTask}`);
    } else {
      navigate('/intro');
    }
  };

  const handleDownload = (fileUrl: string) => {
    let fileName = 'file.pdf';
    
    if (validTaskId === "1") {
      fileName = 'מדיניות.pdf';
    } else if (validTaskId === "4") {
      fileName = 'קובץ_פרומפט.pdf';
    }
    
    try {
      fetch(fileUrl)
        .then(response => {
          if (!response.ok) {
            throw new Error(`File not found: ${fileUrl}`);
          }
          return response.blob();
        })
        .then(blob => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          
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
      {/* White overlay for carousel only - makes bg brighter without changing opacity */}
      {!showIntro && (
        <div className="absolute inset-0 bg-white/75 transition-opacity duration-300" />
      )}
      
      <div className="relative z-10">
        <TaskHeader taskTitle={currentTask.title} />

        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
          <TaskSidebar
            validTaskId={validTaskId}
            expandedTask={expandedTask}
            completedTasks={completedTasks}
            onTaskHeaderClick={handleTaskHeaderClick}
            onTaskSelect={handleTaskSelect}
            onNavigateToIntro={() => navigate('/intro')}
          />
      
          <div className="flex-1 p-6 overflow-x-hidden">
            {showIntro ? (
              <TaskIntroScreen
                taskId={validTaskId}
                onContinue={() => setShowIntro(false)}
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
