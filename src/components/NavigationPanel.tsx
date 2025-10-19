import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationPanelProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  disabled?: { prev?: boolean; next?: boolean };
}

export default function NavigationPanel({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onGoTo,
  disabled
}: NavigationPanelProps) {
  return (
    <div className="flex flex-col items-center gap-8 sticky top-24 z-20">
      {/* Previous Arrow */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onPrev}
        disabled={disabled?.prev || currentSlide === 0}
        className="h-10 w-10 rounded-full bg-white shadow-md hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105"
      >
        <ChevronUp className="h-5 w-5 text-blue-600" />
      </Button>
      
      {/* Next Arrow */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onNext}
        disabled={disabled?.next || currentSlide === totalSlides - 1}
        className="h-10 w-10 rounded-full bg-white shadow-md hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105"
      >
        <ChevronDown className="h-5 w-5 text-blue-600" />
      </Button>
    </div>
  );
}

