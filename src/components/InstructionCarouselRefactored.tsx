import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import MiniCard from "@/components/MiniCard";
import LeftNavigationPanel from "@/components/LeftNavigationPanel";
import type { ParsedMiniCard, CardAction } from "@/lib/ContentParser";

interface InstructionCarouselRefactoredProps {
  miniCards: ParsedMiniCard[];
  onCardChange?: (index: number) => void;
  onActionClick?: (action: CardAction) => void;
}

export default function InstructionCarouselRefactored({
  miniCards,
  onCardChange,
  onActionClick,
}: InstructionCarouselRefactoredProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState<number | undefined>(undefined);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'center',
    direction: 'rtl',
    dragFree: false,
    watchDrag: () => true,
  });

  const updateHeight = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    const slides = emblaApi.slideNodes() as HTMLElement[];
    const currentSlideEl = slides?.[index] as HTMLElement | undefined;
    if (currentSlideEl) {
      const contentHeight = currentSlideEl.offsetHeight;
      const safetyBottomGap = 32;
      const newHeight = contentHeight + safetyBottomGap;
      setViewportHeight(newHeight);
    }
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const newIndex = emblaApi.selectedScrollSnap();
    setCurrentIndex(newIndex);
    updateHeight();
    
    // Dispatch event for parent components
    const event = new CustomEvent('instructionCardChange', {
      detail: { currentSlide: newIndex }
    });
    window.dispatchEvent(event);
    
    // Call callback if provided
    onCardChange?.(newIndex);
  }, [emblaApi, updateHeight, onCardChange]);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on('select', onSelect);
    onSelect(); // Initialize
    updateHeight();
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect, updateHeight]);

  useEffect(() => {
    const onResize = () => updateHeight();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateHeight]);

  const navigateToCard = useCallback((index: number) => {
    if (emblaApi) {
      const clampedIndex = Math.max(0, Math.min(index, miniCards.length - 1));
      emblaApi.scrollTo(clampedIndex);
    }
  }, [emblaApi, miniCards.length]);

  const handleNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext();
    }
  }, [emblaApi]);

  const handlePrevious = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev();
    }
  }, [emblaApi]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex < miniCards.length - 1) {
        handleNext();
      } else if (e.key === 'ArrowRight' && currentIndex > 0) {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, miniCards.length, handleNext, handlePrevious]);

  if (miniCards.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto my-6 relative">
      {/* Left Navigation Panel */}
      <LeftNavigationPanel
        currentIndex={currentIndex}
        totalCards={miniCards.length}
        onNavigate={navigateToCard}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />

      {/* Carousel */}
      <div
        className="overflow-hidden"
        ref={emblaRef}
        style={{
          height: viewportHeight,
          transition: 'height 200ms ease',
        }}
        role="region"
        aria-label={`כרטיס ${currentIndex + 1} מתוך ${miniCards.length}`}
        aria-live="polite"
      >
        <div className="flex items-start">
          {miniCards.map((card) => (
            <div key={card.id} className="flex-none w-full px-2">
              <div className="flex justify-center">
                <MiniCard
                  id={card.id}
                  content={card.content}
                  cardNumber={card.cardNumber}
                  actions={card.actions}
                  isSpecialType={card.isSpecialType}
                  onActionClick={onActionClick}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
