import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { TASKS } from "@/data/taskContent";

interface TaskSidebarProps {
  validTaskId: string;
  expandedTask: string;
  completedTasks: Set<string>;
  onTaskHeaderClick: (taskId: string, event: React.MouseEvent) => void;
  onTaskSelect: (taskId: string) => void;
  onNavigateToIntro: () => void;
}

export default function TaskSidebar({
  validTaskId,
  expandedTask,
  completedTasks,
  onTaskHeaderClick,
  onTaskSelect,
  onNavigateToIntro
}: TaskSidebarProps) {
  return (
    <div className="w-72 bg-white/95 backdrop-blur-sm border-l border-gray-200 p-3 shadow-lg flex-shrink-0 overflow-y-auto max-h-[calc(100vh-5.5rem)] rounded-bl-3xl h-fit no-scrollbar">
      <div className="space-y-3">
        {/* Tasks List */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-800 mb-2">התנסות במשימות משולחן העבודה</h4>
          {Object.entries(TASKS).map(([id, task]) => {
            const isActive = validTaskId === id;
            const isCompleted = completedTasks.has(id);
            
            return (
              <div key={id} className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${
                isActive ? 'scale-105' : ''
              }`}>
                <Button
                  variant="ghost"
                  className={`w-full justify-between h-auto rounded-xl transition-all duration-300 ${
                    isActive ? 'p-3' : 'p-2.5'
                  } ${
                    expandedTask === id ? 'hover:bg-transparent hover:opacity-100' : 'hover:bg-gray-50'
                  }`}
                  onClick={(event) => onTaskHeaderClick(id, event)}
                >
                  <div className="text-right flex-1">
                    <div className={`font-semibold ${isActive ? 'text-blue-600 text-sm' : 'text-gray-700 text-xs'}`}>
                      {task.shortTitle}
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
                          : 'hover:text-gray-700'
                      }`}
                      style={isActive ? { backgroundColor: '#27A9E1' } : {}}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.backgroundColor = 'rgba(39, 169, 225, 0.2)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.backgroundColor = '';
                        }
                      }}
                      onClick={() => onTaskSelect(id)}
                    >
                      <span>
                        {(id === '0' || id === '1') 
                          ? 'כנסו למשימה' 
                          : (isActive ? 'בביצוע כעת' : 'כנסו למשימות')}
                      </span>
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
            style={{ background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)' }}
            onClick={onNavigateToIntro}
          >
            <div className="flex items-center justify-between w-full relative">
              <img 
                src="/work.svg" 
                alt="Workshop icon" 
                className="w-5 h-5 flex-shrink-0"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="font-semibold text-xs leading-tight">
                    פתרון אתגרים ארגוניים
                  </div>
                  <div className="font-semibold text-xs leading-tight">
                    באמצעות בינה מלאכותית
                  </div>
                </div>
              </div>
              <div className="w-5 h-5 flex-shrink-0 invisible"></div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}

