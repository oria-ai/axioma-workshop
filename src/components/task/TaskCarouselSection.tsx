import { ArrowLeft } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import InstructionCarousel, { InstructionCard } from "@/components/InstructionCarousel";

interface TaskCarouselSectionProps {
  taskId: string;
  carouselCards: InstructionCard[];
  currentCardIndex: number;
  emblaApiRef: (api: any) => void;
  onSlideChange: (index: number) => void;
  onDownload: (fileUrl: string) => void;
  currentTaskFileUrl?: string;
  onNextTask: () => void;
  getNextButtonText: () => string;
}

export default function TaskCarouselSection({
  taskId,
  carouselCards,
  currentCardIndex,
  emblaApiRef,
  onSlideChange,
  onDownload,
  currentTaskFileUrl,
  onNextTask,
  getNextButtonText
}: TaskCarouselSectionProps) {
  return (
    <>
      <div className="px-4 max-w-6xl mx-auto">
        <InstructionCarousel 
          cards={carouselCards}
          emblaApiRef={emblaApiRef}
          onSlideChange={onSlideChange}
          onDownload={onDownload}
          currentTaskFileUrl={currentTaskFileUrl}
          showNavigation={true}
          key={`carousel-${taskId}`}
        />
      </div>
      
      {/* Next Task Button */}
      <div className="flex flex-col items-center gap-4 mt-6 w-full max-w-md mx-auto px-4">
        {/* Next task button - show on last card */}
        {currentCardIndex === carouselCards.length - 1 ? (
          <AnimatedButton
            onClick={onNextTask}
            variant="primary"
            size="md"
            icon={<ArrowLeft size={20} />}
            iconPosition="right"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            {getNextButtonText()}
          </AnimatedButton>
        ) : null}
      </div>
    </>
  );
}

