import { ArrowLeft, Lightbulb, AlertTriangle } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import InstructionCarousel, { InstructionCard, SubCard } from "@/components/InstructionCarousel";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { useMemo } from "react";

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
  // Extract tip cards from current card
  const currentTipCards = useMemo(() => {
    const currentCard = carouselCards[currentCardIndex];
    if (!currentCard?.subCards) return [];
    return currentCard.subCards.filter(subCard => subCard.isTip);
  }, [carouselCards, currentCardIndex]);

  // Get current card title
  const currentCardTitle = useMemo(() => {
    const currentCard = carouselCards[currentCardIndex];
    return currentCard?.title;
  }, [carouselCards, currentCardIndex]);

  // Filter out tip cards from carousel cards and remove title (will be shown separately)
  const carouselCardsWithoutTips = useMemo(() => {
    return carouselCards.map(card => {
      if (!card.subCards) return card;
      return {
        ...card,
        title: undefined, // Remove title from carousel, will be shown separately
        subCards: card.subCards.filter(subCard => !subCard.isTip)
      };
    });
  }, [carouselCards]);

  const renderTipCard = (subCard: SubCard) => {
    const gradient = subCard.customGradient || 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)';
    const iconColor = subCard.customGradient ? 'text-green-600' : 'text-blue-600';
    const IconComponent = subCard.customGradient ? AlertTriangle : Lightbulb;

    return (
      <Card 
        key={subCard.id}
        className="border border-blue-400/30 shadow-sm overflow-hidden rounded-xl"
        style={{ background: gradient }}
      >
        <CardContent className="p-2.5">
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
              <IconComponent className={`w-3 h-3 ${iconColor}`} />
            </div>
            <div className="flex-1">
              <p 
                className="text-sm rtl font-medium whitespace-pre-wrap text-white leading-relaxed"
                dangerouslySetInnerHTML={{ __html: subCard.content }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="w-full max-w-5xl ml-auto px-4">
      {/* Full-width Title Header */}
      {currentCardTitle && (
        <h3 className="text-2xl font-bold text-right mb-6 text-[#00A1FF]">
          {currentCardTitle}
        </h3>
      )}
      
      <div className="flex gap-4 items-start">
        {/* Main Carousel */}
        <div className="flex-1 min-w-0">
          <InstructionCarousel 
            cards={carouselCardsWithoutTips}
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

        {/* Tips Section - appears to the left visually (after in HTML for RTL) */}
        {currentTipCards.length > 0 && (
          <div className="w-56 lg:w-64 flex-shrink-0 space-y-2.5">
            {currentTipCards.map(renderTipCard)}
          </div>
        )}
      </div>
    </div>
  );
}

