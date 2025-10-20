import { ArrowLeft } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import InstructionCarousel, { InstructionCard } from "@/components/InstructionCarousel";
import useEmblaCarousel from "embla-carousel-react";

type EmblaCarouselType = ReturnType<typeof useEmblaCarousel>[1];

interface TaskCarouselSectionProps {
  taskId: string;
  carouselCards: InstructionCard[];
  currentCardIndex: number;
  emblaApiRef: (api: EmblaCarouselType) => void;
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
    <div className="px-4 max-w-6xl ml-auto mr-6">
      <div className="space-y-6 max-w-3xl ml-auto">
        <InstructionCarousel 
          cards={carouselCards}
          emblaApiRef={emblaApiRef}
          onSlideChange={onSlideChange}
          onDownload={onDownload}
          currentTaskFileUrl={currentTaskFileUrl}
          showNavigation={true}
          key={`carousel-${taskId}`}
          bottomButton={
            currentCardIndex === carouselCards.length - 1 ? (
              <AnimatedButton
                onClick={onNextTask}
                variant="primary"
                size="md"
                icon={<ArrowLeft size={20} />}
                iconPosition="right"
                className="w-60 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                {getNextButtonText()}
              </AnimatedButton>
            ) : null
          }
        />
      </div>
    </div>
  );
}

