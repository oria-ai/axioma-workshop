import { ArrowLeft, Lightbulb, AlertTriangle, Wrench } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import InstructionCarousel, { InstructionCard, SubCard } from "@/components/InstructionCarousel";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { useMemo } from "react";
import { TOOL_TOOLTIPS, newlineToBr } from "@/data/taskContent";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const isMobile = useIsMobile();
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

  // Extract tooltip tip cards from current card for buttons with 1 or 2 actions
  const currentTooltipTipCards = useMemo(() => {
    const currentCard = carouselCards[currentCardIndex];
    if (!currentCard?.subCards) return [];
    
    // Get all non-tip subCards to calculate positioning
    const nonTipSubCards = currentCard.subCards.filter(subCard => !subCard.isTip);
    
    const tooltipTips: Array<{
      id: string;
      content: string;
      isTip: boolean;
      isTooltipTip: boolean;
      sourceSubCardId: number;
      position?: number;
    }> = [];
    
    currentCard.subCards.forEach(subCard => {
      // Only non-tip subCards with 1 or 2 actions
      if (subCard.isTip) return;
      if (!subCard.actions || subCard.actions.length === 0) return;
      if (subCard.actions.length > 2) return;
      
      // Calculate position based on how many non-tip subCards come before this one
      const position = nonTipSubCards.findIndex(sc => sc.id === subCard.id);
      
      // Create a tooltip tip card for EACH action that has a tooltip
      subCard.actions.forEach((action, actionIndex) => {
        if (action.tooltipKey && TOOL_TOOLTIPS[action.tooltipKey]) {
          const toolName = action.label || '';
          const tooltipText = TOOL_TOOLTIPS[action.tooltipKey];
          // Format as: "ToolName - explanation"
          const formattedContent = `${toolName} - ${tooltipText}`;
          
          tooltipTips.push({
            id: `tooltip-${subCard.id}-${actionIndex}`,
            content: newlineToBr(formattedContent),
            isTip: true,
            isTooltipTip: true,
            sourceSubCardId: subCard.id,
            position: position >= 0 ? position : undefined
          });
        }
      });
    });
    
    return tooltipTips;
  }, [carouselCards, currentCardIndex]);

  const renderTipCard = (subCard: SubCard) => {
    const gradient = subCard.customGradient || 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)';
    const iconColor = subCard.customGradient ? 'text-green-600' : 'text-blue-600';
    
    // Determine which icon to use
    let IconComponent;
    if ((subCard as any).isTooltipTip) {
      IconComponent = Wrench;
    } else if (subCard.customGradient) {
      IconComponent = AlertTriangle;
    } else {
      // For regular tips, use tip.svg with blue color
      return (
        <Card 
          key={subCard.id}
          className="border border-blue-400/30 shadow-sm overflow-hidden rounded-xl"
          style={{ background: gradient }}
        >
          <CardContent className="p-2.5">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                <svg className="w-3 h-3" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.4375 22.75H10.5625C10.1141 22.75 9.75 22.3859 9.75 21.9375C9.75 21.4891 10.1141 21.125 10.5625 21.125H15.4375C15.8859 21.125 16.25 21.4891 16.25 21.9375C16.25 22.3859 15.8859 22.75 15.4375 22.75Z" fill="#3B82F6"/>
                  <path d="M13 3.74512C12.5516 3.74512 12.1875 3.38102 12.1875 2.93262V0.8125C12.1875 0.364102 12.5516 0 13 0C13.4484 0 13.8125 0.364102 13.8125 0.8125V2.93262C13.8125 3.38102 13.4484 3.74512 13 3.74512Z" fill="#3B82F6"/>
                  <path d="M20.118 6.6938C19.9098 6.6938 19.7021 6.61458 19.5437 6.45563C19.2263 6.13825 19.2263 5.62384 19.5437 5.30646L21.0433 3.80688C21.3607 3.4895 21.8751 3.4895 22.1925 3.80688C22.5098 4.12427 22.5098 4.63868 22.1925 4.95606L20.6929 6.45563C20.5334 6.61356 20.3257 6.6938 20.1175 6.6938H20.118Z" fill="#3B82F6"/>
                  <path d="M25.1875 13.8125H23.0674C22.619 13.8125 22.2549 13.4484 22.2549 13C22.2549 12.5516 22.619 12.1875 23.0674 12.1875H25.1875C25.6359 12.1875 26 12.5516 26 13C26 13.4484 25.6359 13.8125 25.1875 13.8125Z" fill="#3B82F6"/>
                  <path d="M21.6176 22.4306C21.4094 22.4306 21.2017 22.3514 21.0433 22.1925L19.5437 20.6929C19.2263 20.3755 19.2263 19.8611 19.5437 19.5437C19.8611 19.2263 20.3755 19.2263 20.6929 19.5437L22.1925 21.0433C22.5098 21.3607 22.5098 21.8751 22.1925 22.1925C22.033 22.3519 21.8253 22.4306 21.6171 22.4306H21.6176Z" fill="#3B82F6"/>
                  <path d="M4.38171 22.4306C4.17351 22.4306 3.96581 22.3514 3.80737 22.1925C3.48999 21.8751 3.48999 21.3607 3.80737 21.0433L5.30694 19.5437C5.62433 19.2263 6.13874 19.2263 6.45612 19.5437C6.77351 19.8611 6.77351 20.3755 6.45612 20.6929L4.95655 22.1925C4.7971 22.3519 4.5894 22.4306 4.3812 22.4306H4.38171Z" fill="#3B82F6"/>
                  <path d="M2.93262 13.8125H0.8125C0.364102 13.8125 0 13.4484 0 13C0 12.5516 0.364102 12.1875 0.8125 12.1875H2.93262C3.38102 12.1875 3.74512 12.5516 3.74512 13C3.74512 13.4484 3.38102 13.8125 2.93262 13.8125Z" fill="#3B82F6"/>
                  <path d="M5.88128 6.6938C5.67308 6.6938 5.46538 6.61458 5.30694 6.45563L3.80737 4.95606C3.48999 4.63868 3.48999 4.12427 3.80737 3.80688C4.12476 3.4895 4.63917 3.4895 4.95655 3.80688L6.45612 5.30646C6.77351 5.62384 6.77351 6.13825 6.45612 6.45563C6.29565 6.61356 6.08897 6.6938 5.88077 6.6938H5.88128Z" fill="#3B82F6"/>
                  <path d="M17.0623 13.5418C16.6139 13.5418 16.2498 13.1777 16.2498 12.7293C16.2498 11.0861 14.9143 9.75 13.2705 9.75C12.8221 9.75 12.458 9.3859 12.458 8.9375C12.458 8.4891 12.8221 8.125 13.2705 8.125C15.8086 8.125 17.8748 10.1908 17.8748 12.7293C17.8748 13.1777 17.5107 13.5418 17.0623 13.5418Z" fill="#3B82F6"/>
                  <path d="M14.3546 26.0001H11.6464C10.7334 26.0001 9.75075 25.307 9.75075 23.7856V21.8747C9.75075 20.7255 9.26122 19.6702 8.4411 19.0527C6.07419 17.2708 4.97883 14.3392 5.58212 11.402C6.1727 8.52478 8.50051 6.18782 11.3747 5.58657C13.6594 5.10669 15.9984 5.66224 17.7818 7.11204C19.5627 8.55931 20.5844 10.7053 20.5844 13.0001C20.5844 15.2949 19.5282 17.508 17.6863 18.9563C16.7743 19.6733 16.2507 20.6722 16.2507 21.6959V24.104C16.2507 25.1495 15.4002 25.9996 14.3551 25.9996L14.3546 26.0001ZM12.985 7.044C12.5605 7.044 12.1324 7.08818 11.7043 7.17704C9.4552 7.64728 7.63419 9.47591 7.17157 11.7281C6.69575 14.0432 7.55598 16.3527 9.4161 17.7538C10.6415 18.677 11.3737 20.2172 11.3737 21.8747V23.7856C11.3737 23.8841 11.3869 24.3751 11.6444 24.3751H14.3525C14.5018 24.3751 14.6232 24.2538 14.6232 24.1045V21.6964C14.6232 20.1699 15.3727 18.7064 16.6793 17.6781C18.1276 16.5406 18.9574 14.8354 18.9574 13.0001C18.9574 11.1649 18.1535 9.51095 16.754 8.37345C15.6835 7.50458 14.3566 7.044 12.984 7.044H12.985Z" fill="#3B82F6"/>
                </svg>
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
    }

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
    <div className="w-full px-4">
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
            showNavigation={taskId !== "0"}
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

        {/* Tips Section - appears to the left visually (after in HTML for RTL) - hidden on mobile */}
        {!isMobile && (
          <div className="w-56 lg:w-64 flex-shrink-0 space-y-2.5">
            {currentTipCards.length > 0 && currentTipCards.map(renderTipCard)}
            {currentTipCards.length > 0 && currentTooltipTipCards.length > 0 && (
              <div className="border-t border-blue-300/30 my-2"></div>
            )}
            {currentTooltipTipCards.length > 0 && currentTooltipTipCards.map(renderTipCard)}
          </div>
        )}
      </div>
    </div>
  );
}

