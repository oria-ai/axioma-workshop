import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { RAW_TASK_INSTRUCTIONS } from "@/data/taskContent";

interface TaskIntroScreenProps {
  taskId: string;
  onContinue: () => void;
}

export default function TaskIntroScreen({ taskId, onContinue }: TaskIntroScreenProps) {
  const getIntroContent = () => {
    const firstCard = RAW_TASK_INSTRUCTIONS[taskId][0];
    if (!firstCard || !firstCard.content) return { part1: '', part2: '' };
    
    const content = firstCard.content;
    
    // Define split points - last words before the blue card for each task
    const splitMarkers: Record<string, string> = {
      "1": "ממסמכים מקצועיים.",
      "2": "עבודה מעשית.",
      "3": "התקשורת הכתובה שלכם.",
      "4": "שגרות ניהול קיימות.",
      "5": "ושיחות משוב."
    };
    
    const marker = splitMarkers[taskId];
    if (marker) {
      const splitIndex = content.indexOf(marker);
      if (splitIndex !== -1) {
        const endOfMarker = splitIndex + marker.length;
        return {
          part1: content.substring(0, endOfMarker).trim(),
          part2: content.substring(endOfMarker).trim()
        };
      }
    }
    
    // Fallback: split roughly in half if marker not found
    const midPoint = Math.floor(content.length / 2);
    return {
      part1: content.substring(0, midPoint).trim(),
      part2: content.substring(midPoint).trim()
    };
  };

  const { part1, part2 } = getIntroContent();

  return (
    <div className="px-4 max-w-6xl ml-auto mr-6">
      <div className="space-y-6 max-w-3xl ml-auto">
        {/* Part 1: Plain text */}
        <div className="text-right">
          <p className="text-2xl text-white font-medium leading-relaxed whitespace-pre-wrap">
            {part1}
          </p>
        </div>

        {/* Part 2: Blue card with icon */}
        <div className="flex justify-start">
          <Card className="border-none shadow-lg rounded-3xl max-w-2xl" style={{ background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)' }}>
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-white rounded-full p-3 flex-shrink-0">
                  <Lightbulb className="h-6 w-6" style={{ color: '#5857E1' }} />
                </div>
                <h3 className="text-2xl font-bold text-white text-right">
                  מה תעשו במשימות?
                </h3>
              </div>
              <p className="text-white text-right text-xl leading-relaxed whitespace-pre-wrap">
                {part2}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Forward Button */}
        <div className="flex justify-center mt-8">
          <Button
            onClick={onContinue}
            className="bg-white text-black hover:bg-gray-100 rounded-xl px-8 py-6 text-xl font-medium shadow-md transition-all hover:scale-105"
          >
            קדימה, בואו נתקדם
          </Button>
        </div>
      </div>
    </div>
  );
}

