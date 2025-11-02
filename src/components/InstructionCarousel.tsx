import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { FileDown, ExternalLink, ChevronLeft, ChevronRight, Lightbulb, AlertTriangle } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TooltipArrow } from "@/components/ui/tooltip";
import { TOOL_TOOLTIPS, newlineToBr } from "@/data/taskContent";

// Action button type
export type ActionColor = 'purple' | 'blue';
export type CardAction = {
  type: 'link' | 'download';
  label: string;
  url?: string;
  fileUrl?: string;
  color?: ActionColor;
  forceBlock?: boolean; // Force button to be on new line even if it's the only button
  tooltipKey?: string; // Key to lookup tooltip text from TOOL_TOOLTIPS
};

// Sub-card for numbered instructions
export type SubCard = {
  id: number;
  content: string;
  actions?: CardAction[];
  isTip?: boolean;
  customGradient?: string; // Custom gradient for special tip cards
};

// Instruction card type
export type InstructionCard = {
  id: number;
  content?: string;
  title?: string;
  subCards?: SubCard[];
  bgColor?: string;
  actions?: CardAction[];
};

interface InstructionCarouselProps {
  cards: InstructionCard[];
  onSlideChange?: (index: number) => void;
  emblaApiRef?: (api: ReturnType<typeof useEmblaCarousel>[1]) => void;
  onDownload?: (fileUrl: string) => void;
  currentTaskFileUrl?: string;
  showNavigation?: boolean;
  bottomButton?: React.ReactNode;
}

const ACTION_BUTTON_COLOR_CLASSES: Record<ActionColor, string> = {
  purple: 'bg-purple-600 hover:bg-purple-700 text-white',
  blue: 'bg-blue-600 hover:bg-blue-700 text-white',
};

export default function InstructionCarousel({ 
  cards, 
  onSlideChange,
  emblaApiRef,
  onDownload,
  currentTaskFileUrl,
  showNavigation = true,
  bottomButton
}: InstructionCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [containerHeight, setContainerHeight] = useState<number | 'auto'>('auto');
  const slideRefs = useState<(HTMLDivElement | null)[]>(() => new Array(cards.length).fill(null))[0];
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    direction: 'rtl',
    dragFree: false,
    watchDrag: () => false
  });

  // Expose embla API to parent
  useEffect(() => {
    if (emblaApiRef && emblaApi) {
      emblaApiRef(emblaApi);
    }
  }, [emblaApi, emblaApiRef]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const newIndex = emblaApi.selectedScrollSnap();
    setCurrentSlide(newIndex);
    
    // Update container height based on current slide
    if (slideRefs[newIndex]) {
      const slideHeight = slideRefs[newIndex]?.offsetHeight || 0;
      setContainerHeight(slideHeight);
    }
    
    if (onSlideChange) {
      onSlideChange(newIndex);
    }
    
    // Dispatch event for parent components to listen for
    const event = new CustomEvent('instructionCardChange', { 
      detail: { currentSlide: newIndex } 
    });
    window.dispatchEvent(event);
  }, [emblaApi, onSlideChange, slideRefs]);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on('select', onSelect);
    onSelect();
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Initial height calculation and resize observer
  useEffect(() => {
    if (slideRefs[currentSlide]) {
      const updateHeight = () => {
        const slideHeight = slideRefs[currentSlide]?.offsetHeight || 0;
        setContainerHeight(slideHeight);
      };
      
      // Initial calculation
      updateHeight();
      
      // Observe size changes
      const resizeObserver = new ResizeObserver(() => {
        updateHeight();
      });
      
      if (slideRefs[currentSlide]) {
        resizeObserver.observe(slideRefs[currentSlide]!);
      }
      
      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [slideRefs, currentSlide, cards]);

  // Helper to render action buttons
  const renderActionButtons = (actions?: CardAction[], isInline?: boolean) => {
    if (!actions || actions.length === 0) return null;

    // Check if any button has forceBlock
    const hasForceBlock = actions.some(action => action.forceBlock);
    // If only one button and isInline is true and no forceBlock, render inline
    const shouldBeInline = isInline && actions.length === 1 && !hasForceBlock;

    // Helper to wrap button with tooltip if tooltipKey exists
    const wrapWithTooltip = (button: React.ReactNode, tooltipKey?: string) => {
      if (!tooltipKey || !TOOL_TOOLTIPS[tooltipKey]) {
        return button;
      }
      
      // Process tooltip text: convert newlines to <br> and add LTR marks for English words
      const processTooltipText = (text: string) => {
        // First convert newlines to <br> tags
        const withBreaks = newlineToBr(text);
        // Wrap English words/phrases with LTR marks to fix direction issues
        // This regex matches English words, numbers, and common punctuation
        return withBreaks.replace(/([A-Za-z0-9\-_]+(?:\s+[A-Za-z0-9\-_]+)*)/g, '\u202A$1\u202C');
      };
      
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            {button}
          </TooltipTrigger>
          <TooltipContent 
            side="top" 
            className="bg-black text-white z-[9999] max-w-none rounded-2xl shadow-lg border-0 px-4 py-3"
            sideOffset={12}
            avoidCollisions={true}
          >
            <TooltipArrow className="fill-black" width={12} height={6} />
            <div 
              className="max-w-xs text-right leading-relaxed"
              dir="rtl"
              dangerouslySetInnerHTML={{ __html: processTooltipText(TOOL_TOOLTIPS[tooltipKey]) }}
            />
          </TooltipContent>
        </Tooltip>
      );
    };

    return (
      <TooltipProvider delayDuration={200} skipDelayDuration={0}>
        <div className={shouldBeInline ? "flex gap-2 float-left ml-2 mt-2 mb-2" : "flex gap-2 justify-start mt-2 mb-2 flex-wrap"}>
          {actions.map((action, actionIndex) => {
            const defaultColor: ActionColor = action.type === 'link' ? 'purple' : 'blue';
            const colorClass = ACTION_BUTTON_COLOR_CLASSES[action.color ?? defaultColor];
            
            if (action.type === 'link' && action.url) {
              const button = (
                <AnimatedButton
                  key={`action-${actionIndex}`}
                  size="sm"
                  onClick={() => window.open(action.url!, '_blank')}
                  icon={<ExternalLink size={16} />}
                  className={colorClass}
                >
                  {action.label}
                </AnimatedButton>
              );
              return (
                <div key={`action-${actionIndex}`}>
                  {wrapWithTooltip(button, action.tooltipKey)}
                </div>
              );
            }
            
            if (action.type === 'download' && onDownload) {
              const fileUrlToUse = action.fileUrl ?? currentTaskFileUrl;
              if (!fileUrlToUse) return null;
              const button = (
                <AnimatedButton
                  key={`action-${actionIndex}`}
                  size="sm"
                  onClick={() => onDownload(fileUrlToUse)}
                  icon={<FileDown size={16} />}
                  className={colorClass}
                >
                  {action.label}
                </AnimatedButton>
              );
              return (
                <div key={`action-${actionIndex}`}>
                  {wrapWithTooltip(button, action.tooltipKey)}
                </div>
              );
            }
            
            return null;
          })}
        </div>
      </TooltipProvider>
    );
  };

  return (
    <div className="w-full">
      <div className="relative">
        <div 
          className="overflow-hidden rounded-lg transition-all duration-300" 
          ref={emblaRef}
          style={{ height: containerHeight === 'auto' ? 'auto' : `${containerHeight}px` }}
        >
          <div className="flex items-start">
            {cards.map((card, index) => (
              <div 
                key={card.id} 
                className="flex-none w-full relative px-2 pb-4"
                ref={(el) => (slideRefs[index] = el)}
              >
                {/* Card with subCards (title + numbered mini-cards) */}
                {card.subCards ? (
                  <div className="space-y-3">
                    {/* Subtask Title Header - only render if title exists */}
                    {card.title && (
                      <h3 className="text-2xl font-bold text-right mb-3" style={{ color: '#00A1FF' }}>
                        {card.title}
                      </h3>
                    )}
                    
                    {/* Sub-cards (numbered instructions or tip cards) */}
                    {card.subCards.map((subCard, subCardIndex) => {
                      const gradient = subCard.customGradient || 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)';
                      const iconColor = subCard.customGradient ? 'text-green-600' : 'text-blue-600';
                      const IconComponent = subCard.customGradient ? AlertTriangle : Lightbulb;
                      
                      // Calculate the display number by counting only non-tip cards before this one
                      const displayNumber = card.subCards
                        .slice(0, subCardIndex)
                        .filter(sc => !sc.isTip).length + 1;
                      
                      return (
                        <Card 
                          key={`${card.id}-${subCard.id}`}
                          className={`border shadow-md overflow-hidden rounded-2xl ${
                            subCard.isTip 
                              ? 'border-blue-400/30' 
                              : 'border-primary/20 bg-white'
                          }`}
                          style={subCard.isTip ? { background: gradient } : undefined}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              {subCard.isTip ? (
                                <div className="w-7 h-7 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                                  <IconComponent className={`w-4 h-4 ${iconColor}`} />
                                </div>
                              ) : (
                                <div className="w-7 h-7 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white font-bold text-sm">
                                  {displayNumber}
                                </div>
                              )}
                              <div className="flex-1">
                                <p 
                                  className={`text-base rtl font-medium whitespace-pre-wrap inline ${
                                    subCard.isTip ? 'text-white' : 'text-foreground'
                                  }`}
                                  dangerouslySetInnerHTML={{ __html: subCard.content }}
                                />
                                {renderActionButtons(subCard.actions, true)}
                              </div>
                    </div>
                  </CardContent>
                </Card>
                      );
                    })}
                  </div>
                ) : (
                  /* Regular card (intro card with just content) */
                  <Card className="border border-primary/20 bg-white shadow-md overflow-hidden rounded-2xl">
                    <CardContent className="p-5">
                      <p 
                        className="text-base rtl text-foreground font-medium whitespace-pre-wrap inline"
                        dangerouslySetInnerHTML={{ __html: card.content || '' }}
                      />
                      {renderActionButtons(card.actions, true)}
                    </CardContent>
                  </Card>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Navigation Below Cards - Positioned right after content */}
        {showNavigation && (
          <div className="flex items-center justify-center gap-6 mt-4">
            {/* Previous Arrow */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={currentSlide === 0}
              className="h-10 w-10 rounded-full bg-white shadow-md hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105"
            >
              <ChevronRight className="h-5 w-5 text-blue-600" />
            </Button>
            
            {/* Dot Indicators */}
          <div className="flex gap-2">
            {cards.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  currentSlide === index ? "bg-primary" : "bg-primary/30"
                }`}
                  onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? "true" : "false"}
              />
            ))}
          </div>
            
            {/* Next Arrow */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => emblaApi?.scrollNext()}
              disabled={currentSlide === cards.length - 1}
              className="h-10 w-10 rounded-full bg-white shadow-md hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5 text-blue-600" />
            </Button>
        </div>
        )}
        
        {/* Bottom Button - centered below navigation */}
        {bottomButton && (
          <div className="flex justify-center mt-6">
            {bottomButton}
          </div>
        )}
      </div>
    </div>
  );
}
