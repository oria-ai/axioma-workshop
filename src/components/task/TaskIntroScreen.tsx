import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { TASK_INTRO_DATA } from "@/data/taskContent";

interface TaskIntroScreenProps {
  taskId: string;
  onContinue: () => void;
}

export default function TaskIntroScreen({ taskId, onContinue }: TaskIntroScreenProps) {
  const introData = TASK_INTRO_DATA[taskId];
  
  if (!introData) {
    return null;
  }

  const { introText, cards } = introData;
  const cardCount = cards.length;

  return (
    <div className="px-4 max-w-6xl ml-auto mr-6">
      <div className="space-y-6 max-w-3xl ml-auto">
        {/* Part 1: Plain text */}
        <div className="text-right">
          <p className="text-lg text-white font-medium leading-relaxed whitespace-pre-wrap">
            {introText}
          </p>
        </div>

        {/* Header outside cards */}
        <div className="flex items-center gap-3 justify-start">
          <div className="bg-white rounded-full p-2 flex-shrink-0">
            <Lightbulb className="h-4 w-4" style={{ color: '#5857E1' }} />
          </div>
          <h3 className="text-xl font-bold text-white text-right">
            {taskId === "0" ? "מה תלמדו במשימה?" : "מה תלמדו במשימות?"}
          </h3>
        </div>

        {/* Cards container */}
        {taskId === "0" ? (
          <div className="flex justify-start">
            <Card 
              className="border-none shadow-lg rounded-2xl max-w-xl" 
              style={{ background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)' }}
            >
              <CardContent className="p-6">
                <p className="text-white text-right text-base leading-relaxed whitespace-pre-wrap">
                  {cards[0]}
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div 
            className={cardCount === 4 
              ? "flex justify-start gap-4 max-w-5xl w-full" 
              : "flex justify-start gap-4 max-w-xl"
            }
          >
            {cards.map((cardText, index) => (
              <Card 
                key={index}
                className="border-none shadow-lg rounded-2xl flex-1 min-w-0 flex flex-col" 
                style={{ background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)' }}
              >
                <CardContent className="px-5 py-3 flex-1 flex items-center justify-center">
                  <p className="text-white text-center text-base leading-relaxed whitespace-pre-wrap">
                    {cardText}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Forward Button */}
        <div className="flex justify-start mt-8">
          <Button
            onClick={onContinue}
            className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 h-10 w-60"
          >
            קדימה, בואו נתקדם
          </Button>
        </div>
      </div>
    </div>
  );
}
