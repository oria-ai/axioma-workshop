/**
 * ContentParser - Utility for parsing instruction content and splitting into mini-cards
 * Based on numbered lists and Hebrew markers (טיפ, שימו לב)
 */

export interface ParsedMiniCard {
  id: string;
  content: string;
  cardNumber?: number;
  actions?: CardAction[];
  isSpecialType?: 'tip' | 'attention' | 'normal';
  originalCardId: number;
}

export type ActionColor = 'purple' | 'blue';

export type CardAction = {
  type: 'link' | 'download';
  label: string;
  url?: string;
  fileUrl?: string;
  color?: ActionColor;
};

export class ContentParser {
  /**
   * Split instruction content into mini-cards based on numbered lists and markers
   */
  static splitIntoMiniCards(
    content: string,
    originalCardId: number,
    actions?: CardAction[]
  ): ParsedMiniCard[] {
    try {
      if (!content || content.trim() === '') {
        return [];
      }

      // Check for special markers first
      const specialType = this.detectSpecialMarker(content);
      
      // Check if content has numbered list
      if (this.hasNumberedList(content)) {
        const items = this.extractNumberedItems(content);
        const miniCards: ParsedMiniCard[] = items.map((item, index) => ({
          id: `card-${originalCardId}-mini-${index}`,
          content: item.content,
          cardNumber: item.number,
          isSpecialType: specialType || 'normal',
          originalCardId,
        }));
        
        // Distribute actions to mini-cards
        return this.distributeActions(miniCards, actions);
      }
      
      // Single card (no numbered list)
      return [{
        id: `card-${originalCardId}-single`,
        content: content,
        actions: actions,
        isSpecialType: specialType || 'normal',
        originalCardId,
      }];
      
    } catch (error) {
      console.error('Failed to parse content:', error, content.substring(0, 100));
      // Fallback: return single card with original content
      return [{
        id: `fallback-${originalCardId}-${Date.now()}`,
        content: content,
        actions: actions,
        isSpecialType: 'normal',
        originalCardId,
      }];
    }
  }

  /**
   * Detect if content contains numbered list (1., 2., 3., etc.)
   */
  static hasNumberedList(content: string): boolean {
    // Look for pattern: number followed by period and space at start of line or after <br>
    const numberedPattern = /(?:^|<br>|<br\/>|<br \/>)\s*(\d+)\.\s+/i;
    return numberedPattern.test(content);
  }

  /**
   * Extract numbered items from content
   */
  static extractNumberedItems(content: string): Array<{ number: number; content: string }> {
    const items: Array<{ number: number; content: string }> = [];
    
    // Split by numbered patterns
    const numberedPattern = /(?:<br>|<br\/>|<br \/>)?\s*(\d+)\.\s+/gi;
    const parts = content.split(numberedPattern);
    
    // First part might be header/intro (before any numbers)
    let currentIndex = 0;
    if (parts[0] && parts[0].trim() && !/^\d+$/.test(parts[0].trim())) {
      items.push({
        number: 0, // Header/intro has no number
        content: parts[0].trim()
      });
      currentIndex = 1;
    }
    
    // Process numbered items (pattern: number, content, number, content, ...)
    for (let i = currentIndex; i < parts.length; i += 2) {
      const numberStr = parts[i];
      const itemContent = parts[i + 1];
      
      if (numberStr && itemContent) {
        const number = parseInt(numberStr, 10);
        if (!isNaN(number)) {
          items.push({
            number: number,
            content: itemContent.trim()
          });
        }
      }
    }
    
    return items;
  }

  /**
   * Detect special markers in content
   */
  static detectSpecialMarker(content: string): 'tip' | 'attention' | null {
    const cleanContent = content.replace(/<[^>]*>/g, '').trim();
    
    if (cleanContent.startsWith('טיפ קטן לדרך') || cleanContent.startsWith('טיפ')) {
      return 'tip';
    }
    
    if (cleanContent.startsWith('שימו לב')) {
      return 'attention';
    }
    
    return null;
  }

  /**
   * Distribute actions across mini-cards
   * Default: assign all actions to the last mini-card
   */
  static distributeActions(
    miniCards: ParsedMiniCard[],
    actions?: CardAction[]
  ): ParsedMiniCard[] {
    if (!actions || actions.length === 0 || miniCards.length === 0) {
      return miniCards;
    }

    // Single mini-card: assign all actions to it
    if (miniCards.length === 1) {
      miniCards[0].actions = actions;
      return miniCards;
    }

    // Multiple mini-cards: assign actions to the last one (typically the action step)
    miniCards[miniCards.length - 1].actions = actions;
    
    return miniCards;
  }
}
