import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";

// Instruction card type
export type InstructionCard = {
  id: number;
  content: string;
  bgColor?: string;
};

interface InstructionCarouselProps {
  cards: InstructionCard[];
}

export default function InstructionCarousel({ cards }: InstructionCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewportHeight, setViewportHeight] = useState<number | undefined>(undefined);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    direction: 'rtl',
    dragFree: false,
    watchDrag: () => false
  });

  const updateHeight = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    const slides = emblaApi.slideNodes() as HTMLElement[];
    const currentSlideEl = slides?.[index] as HTMLElement | undefined;
    if (currentSlideEl) {
      const contentEl = currentSlideEl.querySelector('[data-slide-content]') as HTMLElement | null;
      const navEl = currentSlideEl.querySelector('[data-slide-nav]') as HTMLElement | null;
      const contentHeight = (contentEl?.offsetHeight ?? currentSlideEl.offsetHeight);
      const navHeight = navEl?.offsetHeight ?? 0;
      const safetyBottomGap = 16; // px, accounts for bottom spacing like bottom-2 etc.
      const newHeight = contentHeight + navHeight + safetyBottomGap;
      setViewportHeight(newHeight);
    }
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const newIndex = emblaApi.selectedScrollSnap();
    setCurrentSlide(newIndex);
    updateHeight();
    
    // Dispatch event for parent components to listen for
    const event = new CustomEvent('instructionCardChange', { 
      detail: { currentSlide: newIndex } 
    });
    window.dispatchEvent(event);
  }, [emblaApi, updateHeight]);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on('select', onSelect);
    onSelect(); // Initialize with the current slide
    updateHeight();
    
    // Debug logging
    console.log('Embla API initialized');
    console.log('Total slides:', cards.length);
    console.log('Current slide:', emblaApi.selectedScrollSnap());
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect, updateHeight, cards.length]);

  useEffect(() => {
    const onResize = () => updateHeight();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateHeight]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) {
        console.log('Scrolling to slide:', index); // Debug logging
        emblaApi.scrollTo(index);
      }
    },
    [emblaApi]
  );

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <div className="relative">
        <div className="overflow-hidden rounded-lg" ref={emblaRef} style={{ height: viewportHeight, transition: 'height 200ms ease' }}>
          <div className="flex items-start">
            {cards.map((card, index) => (
              <div key={card.id} className="flex-none w-full relative">
                <Card className="border-2 border-primary/20 bg-white/90 backdrop-blur-sm shadow-md overflow-hidden mx-2 rounded-3xl">
                  <CardContent className="p-0 relative pb-4">
                    {/* Navigation arrows */}
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between" data-slide-nav>
                      {index > 0 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-auto px-6 rounded-full hover:bg-blue-200 bg-blue-100 shadow-sm flex items-center gap-2"
                          onClick={() => emblaApi?.scrollPrev()}
                        >
                          <ArrowRight className="h-11 w-11 text-blue-700" />
                          <span className="text-blue-700 font-medium text-lg">הקודם</span>
                        </Button>
                      )}
                      {index < cards.length - 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-auto px-6 rounded-full hover:bg-blue-200 bg-blue-100 shadow-sm mr-auto flex items-center gap-2"
                          onClick={() => emblaApi?.scrollNext()}
                        >
                          <span className="text-blue-700 font-medium text-lg">
                            {index === 0 ? 'למשימה הראשונה' : 'למשימה הבאה'}
                          </span>
                          <ArrowLeft className="h-11 w-11 text-blue-700" />
                        </Button>
                      )}
                    </div>

                    <div className="flex items-start gap-4 p-6" data-slide-content>
                      {index > 0 && (
                        <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white font-bold">
                          {index}
                        </div>
                      )}
                      <p 
                        className={`text-lg rtl text-foreground font-medium flex-1 whitespace-pre-wrap ${index === 0 ? '' : ''}`}
                        dangerouslySetInnerHTML={{ __html: card.content }}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center mt-4">
          <div className="flex gap-2">
            {cards.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  currentSlide === index ? "bg-primary" : "bg-primary/30"
                }`}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? "true" : "false"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
