import { ExternalLink, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { CardAction } from "@/lib/ContentParser";

interface MiniCardProps {
  id: string;
  content: string;
  cardNumber?: number;
  actions?: CardAction[];
  isSpecialType?: 'tip' | 'attention' | 'normal';
  className?: string;
  onActionClick?: (action: CardAction) => void;
}

const ACTION_BUTTON_COLOR_CLASSES: Record<'purple' | 'blue', string> = {
  purple: 'bg-purple-600 hover:bg-purple-700 text-white',
  blue: 'bg-blue-600 hover:bg-blue-700 text-white',
};

export default function MiniCard({
  id,
  content,
  cardNumber,
  actions,
  isSpecialType = 'normal',
  className,
  onActionClick,
}: MiniCardProps) {
  const getCardStyles = () => {
    const baseStyles = "relative overflow-hidden";
    
    // All cards use the same gradient from Figma
    // Start: rgb(88, 87, 225) = #5857E1
    // End: rgb(62, 116, 212) = #3E74D4
    return cn(baseStyles, className);
  };

  return (
    <Card 
      className={getCardStyles()}
      style={{
        borderRadius: '22px',
        maxWidth: '603px',
        minHeight: '310px',
        background: 'linear-gradient(180deg, rgb(88, 87, 225) 0%, rgb(62, 116, 212) 100%)',
        border: 'none',
      }}
      role="article"
      aria-label={`כרטיס הוראות ${cardNumber || ''}`}
    >
      <CardContent className="p-6 relative">
        {/* Number badge */}
        {cardNumber !== undefined && cardNumber > 0 && (
          <div 
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm"
            aria-label={`שלב ${cardNumber}`}
          >
            {cardNumber}
          </div>
        )}

        {/* Content */}
        <div 
          className="text-white text-lg rtl font-medium leading-relaxed"
          style={{
            fontFamily: 'Rubik, sans-serif',
            fontSize: '24px',
            textAlign: 'right',
          }}
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {/* Action buttons footer */}
        {actions && actions.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 justify-end">
            {actions.map((action, index) => {
              const defaultColor: 'purple' | 'blue' = action.type === 'link' ? 'purple' : 'blue';
              const colorClass = ACTION_BUTTON_COLOR_CLASSES[action.color ?? defaultColor];
              
              if (action.type === 'link' && action.url) {
                return (
                  <Button
                    key={`action-${index}`}
                    className={cn(colorClass, "rounded-full shadow-md")}
                    onClick={() => {
                      window.open(action.url!, '_blank');
                      onActionClick?.(action);
                    }}
                    aria-label={`פתח קישור ל-${action.label}`}
                  >
                    <ExternalLink className="ml-2 h-4 w-4" />
                    {action.label}
                  </Button>
                );
              }
              
              if (action.type === 'download' && action.fileUrl) {
                return (
                  <Button
                    key={`action-${index}`}
                    className={cn(colorClass, "rounded-full shadow-md")}
                    onClick={() => onActionClick?.(action)}
                    aria-label={`הורד ${action.label}`}
                  >
                    <FileDown className="ml-2 h-4 w-4" />
                    {action.label}
                  </Button>
                );
              }
              
              return null;
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
