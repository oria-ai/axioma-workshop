import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LeftNavigationPanelProps {
  currentIndex: number;
  totalCards: number;
  onNavigate: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function LeftNavigationPanel({
  currentIndex,
  totalCards,
  onNavigate,
  onNext,
  onPrevious,
}: LeftNavigationPanelProps) {
  return (
    <div 
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg flex flex-col items-center gap-4"
      role="navigation"
      aria-label="ניווט בין כרטיסים"
    >
      {/* Previous arrow */}
      {currentIndex > 0 && (
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-12 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-700"
          onClick={onPrevious}
          aria-label="כרטיס קודם"
        >
          <ChevronUp className="h-6 w-6" />
        </Button>
      )}

      {/* Dot indicators */}
      <div className="flex flex-col gap-2">
        {Array.from({ length: totalCards }).map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-200 hover:scale-125",
              currentIndex === index ? "bg-primary" : "bg-primary/30"
            )}
            onClick={() => onNavigate(index)}
            aria-label={`עבור לכרטיס ${index + 1}`}
            aria-current={currentIndex === index ? "true" : "false"}
          />
        ))}
      </div>

      {/* Next arrow */}
      {currentIndex < totalCards - 1 && (
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-12 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-700"
          onClick={onNext}
          aria-label="כרטיס הבא"
        >
          <ChevronDown className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
