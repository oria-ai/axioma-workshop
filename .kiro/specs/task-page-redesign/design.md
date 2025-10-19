# Design Document - Task Page Redesign

## Overview

This design document outlines the technical architecture and implementation approach for refactoring the Task page to match the Figma design specifications. The redesign focuses on three major changes: splitting instruction cards into mini-cards, repositioning navigation to the left side, and embedding action buttons within cards.

## Architecture

### High-Level Component Structure

```
TaskPage (3Task.tsx)
├── Header
├── BackgroundImage (plexus-network)
├── WhiteHeaderBar
│   └── TaskTitle (Rubik Bold 48px)
├── TaskDescription (Rubik Medium 24px)
├── LeftNavigationPanel (NEW)
│   ├── ArrowControls
│   └── DotIndicators (vertical)
├── InstructionCarouselRefactored (MODIFIED)
│   └── MiniCardContainer (NEW)
│       ├── MiniCard (NEW - multiple per instruction)
│       │   ├── CardHeader (optional number badge)
│       │   ├── CardContent (parsed HTML)
│       │   └── CardFooter (action buttons)
│       └── GradientBackground
└── TaskListSidebar
    └── TaskAccordion
```

### Data Flow

```
RAW_TASK_INSTRUCTIONS
    ↓
ContentParser.splitIntoMiniCards()
    ↓
MiniCardData[]
    ↓
InstructionCarouselRefactored
    ↓
MiniCard Components (rendered)
    ↓
User Interaction → Navigation Events → State Updates
```

## Components and Interfaces

### 1. MiniCard Component (NEW)

**Purpose:** Render individual mini-cards with content, styling, and embedded actions.

**Props Interface:**
```typescript
interface MiniCardProps {
  id: string;
  content: string;  // HTML string
  cardNumber?: number;  // For numbered cards
  bgColor?: string;
  actions?: CardAction[];
  isSpecialType?: 'tip' | 'attention' | 'normal';
  className?: string;
}
```

**Styling:**
- Background: Linear gradient from `rgb(88, 87, 225)` to `rgb(62, 116, 212)`
- Border radius: `22px`
- Padding: `24px` (6 in Tailwind units)
- Shadow: `shadow-md`
- Max width: `603px`
- Min height: `310px` (auto-expand based on content)

**Behavior:**
- Renders HTML content with `dangerouslySetInnerHTML`
- Displays optional number badge in top-left corner
- Shows action buttons in footer if provided
- Applies special styling for tip/attention cards

### 2. ContentParser Utility (NEW)

**Purpose:** Parse instruction content and split into mini-cards based on markers.

**Functions:**

```typescript
interface ParsedMiniCard {
  id: string;
  content: string;
  cardNumber?: number;
  actions?: CardAction[];
  isSpecialType?: 'tip' | 'attention' | 'normal';
}

class ContentParser {
  /**
   * Split instruction content into mini-cards
   * @param content - Raw HTML content string
   * @param actions - Action buttons for the instruction
   * @returns Array of parsed mini-cards
   */
  static splitIntoMiniCards(
    content: string, 
    actions?: CardAction[]
  ): ParsedMiniCard[];
  
  /**
   * Detect if content contains numbered list
   * @param content - Content to analyze
   * @returns Boolean indicating presence of numbered list
   */
  static hasNumberedList(content: string): boolean;
  
  /**
   * Extract numbered items from content
   * @param content - Content with numbered list
   * @returns Array of numbered items with content
   */
  static extractNumberedItems(content: string): Array<{
    number: number;
    content: string;
  }>;
  
  /**
   * Detect special markers (טיפ, שימו לב)
   * @param content - Content to analyze
   * @returns Type of special marker or null
   */
  static detectSpecialMarker(content: string): 'tip' | 'attention' | null;
  
  /**
   * Distribute actions across mini-cards
   * @param miniCards - Array of mini-cards
   * @param actions - Actions to distribute
   * @returns Mini-cards with actions assigned
   */
  static distributeActions(
    miniCards: ParsedMiniCard[], 
    actions?: CardAction[]
  ): ParsedMiniCard[];
}
```

**Parsing Logic:**

1. **Check for special markers first:**
   - If content starts with "טיפ קטן לדרך" → Create tip-style base card
   - If content starts with "שימו לב" → Create attention-style base card

2. **Check for numbered lists:**
   - Regex pattern: `/(\d+)\.\s+/g`
   - Split content at each numbered item
   - Preserve bold headers within each item

3. **Action distribution:**
   - If only one mini-card → Assign all actions to it
   - If multiple mini-cards → Assign actions to the last mini-card (typically the action step)
   - Special case: If actions are tool-specific, assign to the card mentioning that tool

4. **Content preservation:**
   - Maintain HTML formatting (bold, line breaks)
   - Keep Hebrew text direction (RTL)
   - Preserve emoji and special characters

### 3. LeftNavigationPanel Component (NEW)

**Purpose:** Provide vertical navigation controls on the left side of the viewport.

**Props Interface:**
```typescript
interface LeftNavigationPanelProps {
  currentIndex: number;
  totalCards: number;
  onNavigate: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
}
```

**Layout:**
```
┌─────────────────┐
│                 │
│   ↑ (Previous)  │  ← Arrow button (if not first)
│                 │
│   • • • • •     │  ← Dot indicators (vertical)
│                 │
│   ↓ (Next)      │  ← Arrow button (if not last)
│                 │
└─────────────────┘
```

**Styling:**
- Position: `fixed` at `left: 2rem` (32px from left edge)
- Top: `50%` with `transform: translateY(-50%)` for vertical centering
- Z-index: `50` to stay above content
- Background: Semi-transparent white `bg-white/80` with backdrop blur
- Border radius: `16px`
- Padding: `16px`
- Shadow: `shadow-lg`

**Arrow Buttons:**
- Size: `48px × 48px`
- Background: `bg-blue-100` hover `bg-blue-200`
- Icon color: `text-blue-700`
- Border radius: `rounded-full`
- Margin between arrows: `16px`

**Dot Indicators:**
- Size: `12px × 12px` (larger than current 10px)
- Active: `bg-primary` (blue)
- Inactive: `bg-primary/30`
- Spacing: `8px` vertical gap
- Transition: `transition-all duration-200`
- Hover: Scale to `1.2`

### 4. InstructionCarouselRefactored Component (MODIFIED)

**Purpose:** Manage carousel state and render mini-cards with new navigation.

**Key Changes:**
1. Remove bottom navigation (arrows and dots)
2. Accept mini-card data instead of single cards
3. Integrate with LeftNavigationPanel
4. Adjust height calculation for mini-cards
5. Update RTL scrolling behavior

**Props Interface:**
```typescript
interface InstructionCarouselRefactoredProps {
  miniCards: ParsedMiniCard[];
  onCardChange?: (index: number) => void;
}
```

**State Management:**
```typescript
const [currentIndex, setCurrentIndex] = useState(0);
const [viewportHeight, setViewportHeight] = useState<number | undefined>(undefined);
const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: false,
  align: 'center',  // Changed from 'start'
  direction: 'rtl',
  dragFree: false,
  watchDrag: () => true  // Enable drag
});
```

**Behavior:**
- Calculate height based on tallest mini-card in current view
- Smooth transitions between cards (200ms ease)
- Dispatch custom events for parent tracking
- Support keyboard navigation (arrow keys)
- Handle window resize events

### 5. MiniCardContainer Component (NEW)

**Purpose:** Wrapper for mini-cards with gradient background and proper spacing.

**Props Interface:**
```typescript
interface MiniCardContainerProps {
  children: React.ReactNode;
  className?: string;
}
```

**Styling:**
- Display: `flex flex-col gap-4`
- Max width: `603px`
- Margin: `0 auto` for centering
- Padding: `24px`

## Data Models

### MiniCardData

```typescript
interface MiniCardData {
  id: string;  // Unique identifier (e.g., "task-1-card-2")
  content: string;  // HTML content
  cardNumber?: number;  // Optional number badge (1, 2, 3, etc.)
  bgColor?: string;  // Background color override
  actions?: CardAction[];  // Embedded action buttons
  isSpecialType?: 'tip' | 'attention' | 'normal';  // Card type
  originalCardId: number;  // Reference to original instruction card
}
```

### CardAction (EXISTING - No changes)

```typescript
type ActionColor = 'purple' | 'blue';

type CardAction = {
  type: 'link' | 'download';
  label: string;
  url?: string;
  fileUrl?: string;
  color?: ActionColor;
};
```

### TaskInstruction (MODIFIED)

```typescript
interface TaskInstruction {
  id: number;
  content: string;  // Raw content before parsing
  bgColor: string;
  actions?: CardAction[];
  // NEW: Parsed mini-cards (computed)
  miniCards?: MiniCardData[];
}
```

## Error Handling

### Content Parsing Errors

**Scenario:** Malformed HTML or unexpected content structure

**Handling:**
1. Log error to console with content snippet
2. Fall back to rendering original content as single card
3. Display warning toast to user (optional)
4. Continue with remaining cards

**Implementation:**
```typescript
try {
  const miniCards = ContentParser.splitIntoMiniCards(content, actions);
  return miniCards;
} catch (error) {
  console.error('Failed to parse content:', error, content.substring(0, 100));
  return [{
    id: `fallback-${Date.now()}`,
    content: content,
    actions: actions,
    isSpecialType: 'normal'
  }];
}
```

### Navigation Errors

**Scenario:** Invalid index or navigation state

**Handling:**
1. Clamp index to valid range `[0, totalCards - 1]`
2. Prevent navigation if already at boundary
3. Log warning for debugging

**Implementation:**
```typescript
const navigateToCard = (index: number) => {
  const clampedIndex = Math.max(0, Math.min(index, miniCards.length - 1));
  if (clampedIndex !== index) {
    console.warn(`Navigation index ${index} out of bounds, clamped to ${clampedIndex}`);
  }
  setCurrentIndex(clampedIndex);
  emblaApi?.scrollTo(clampedIndex);
};
```

### Action Button Errors

**Scenario:** Missing URL or file path

**Handling:**
1. Disable button if URL/file is missing
2. Show tooltip explaining the issue
3. Log error for debugging

**Implementation:**
```typescript
const handleActionClick = (action: CardAction) => {
  if (action.type === 'link' && !action.url) {
    console.error('Link action missing URL:', action);
    toast({
      title: "שגיאה",
      description: "הקישור אינו זמין",
      variant: "destructive"
    });
    return;
  }
  // Proceed with action
};
```

## Testing Strategy

### Unit Tests

**ContentParser Tests:**
```typescript
describe('ContentParser', () => {
  test('splits numbered list into mini-cards', () => {
    const content = '<b>Title</b>\n1. First item\n2. Second item';
    const result = ContentParser.splitIntoMiniCards(content);
    expect(result).toHaveLength(3); // Title + 2 items
  });
  
  test('detects tip marker', () => {
    const content = 'טיפ קטן לדרך\nSome tip content';
    const result = ContentParser.splitIntoMiniCards(content);
    expect(result[0].isSpecialType).toBe('tip');
  });
  
  test('preserves HTML formatting', () => {
    const content = '<b>Bold text</b><br>New line';
    const result = ContentParser.splitIntoMiniCards(content);
    expect(result[0].content).toContain('<b>Bold text</b>');
  });
  
  test('distributes actions to last mini-card', () => {
    const content = '1. First\n2. Second';
    const actions = [{ type: 'link', label: 'Test', url: 'http://test.com' }];
    const result = ContentParser.splitIntoMiniCards(content, actions);
    expect(result[1].actions).toEqual(actions);
    expect(result[0].actions).toBeUndefined();
  });
});
```

**MiniCard Component Tests:**
```typescript
describe('MiniCard', () => {
  test('renders content with HTML', () => {
    const { container } = render(
      <MiniCard id="test" content="<b>Test</b>" />
    );
    expect(container.querySelector('b')).toHaveTextContent('Test');
  });
  
  test('displays number badge when provided', () => {
    const { getByText } = render(
      <MiniCard id="test" content="Content" cardNumber={3} />
    );
    expect(getByText('3')).toBeInTheDocument();
  });
  
  test('renders action buttons in footer', () => {
    const actions = [
      { type: 'link', label: 'Click me', url: 'http://test.com' }
    ];
    const { getByText } = render(
      <MiniCard id="test" content="Content" actions={actions} />
    );
    expect(getByText('Click me')).toBeInTheDocument();
  });
});
```

**LeftNavigationPanel Tests:**
```typescript
describe('LeftNavigationPanel', () => {
  test('hides previous arrow on first card', () => {
    const { queryByLabelText } = render(
      <LeftNavigationPanel 
        currentIndex={0} 
        totalCards={5} 
        onNavigate={jest.fn()}
        onNext={jest.fn()}
        onPrevious={jest.fn()}
      />
    );
    expect(queryByLabelText('הקודם')).not.toBeInTheDocument();
  });
  
  test('hides next arrow on last card', () => {
    const { queryByLabelText } = render(
      <LeftNavigationPanel 
        currentIndex={4} 
        totalCards={5} 
        onNavigate={jest.fn()}
        onNext={jest.fn()}
        onPrevious={jest.fn()}
      />
    );
    expect(queryByLabelText('הבא')).not.toBeInTheDocument();
  });
  
  test('highlights active dot indicator', () => {
    const { container } = render(
      <LeftNavigationPanel 
        currentIndex={2} 
        totalCards={5} 
        onNavigate={jest.fn()}
        onNext={jest.fn()}
        onPrevious={jest.fn()}
      />
    );
    const dots = container.querySelectorAll('button[aria-label*="Go to"]');
    expect(dots[2]).toHaveAttribute('aria-current', 'true');
  });
});
```

### Integration Tests

**Full Carousel Flow:**
```typescript
describe('Task Page Integration', () => {
  test('parses instructions and renders mini-cards', () => {
    const { getAllByTestId } = render(<Task />);
    const miniCards = getAllByTestId('mini-card');
    expect(miniCards.length).toBeGreaterThan(1);
  });
  
  test('navigates between cards using left panel', () => {
    const { getByLabelText, getByTestId } = render(<Task />);
    const nextButton = getByLabelText('הבא');
    fireEvent.click(nextButton);
    expect(getByTestId('carousel')).toHaveAttribute('data-current-index', '1');
  });
  
  test('action buttons open correct URLs', () => {
    window.open = jest.fn();
    const { getByText } = render(<Task />);
    const linkButton = getByText('Perplexity');
    fireEvent.click(linkButton);
    expect(window.open).toHaveBeenCalledWith('https://www.perplexity.ai/', '_blank');
  });
});
```

### Visual Regression Tests

**Snapshot Tests:**
- Capture screenshots of each task's mini-cards
- Compare against Figma design exports
- Verify gradient colors, spacing, and typography
- Test responsive behavior at different viewport sizes

**Tools:**
- Percy or Chromatic for visual regression
- Storybook for component isolation
- Playwright for E2E visual testing

## Design Decisions and Rationales

### 1. Why Split Cards into Mini-Cards?

**Decision:** Parse instruction content and create multiple mini-cards instead of one large card.

**Rationale:**
- Improves focus: Users see one action at a time
- Matches Figma design: Design shows smaller, focused cards
- Better mobile experience: Smaller cards are easier to read on mobile
- Clearer progress: More granular navigation shows progress through task

**Trade-offs:**
- More complex parsing logic
- Potential for parsing errors
- More DOM elements to render

### 2. Why Move Navigation to the Left?

**Decision:** Position carousel controls vertically on the left side instead of bottom.

**Rationale:**
- Matches Figma design: Design clearly shows left-side navigation
- Better visibility: Navigation doesn't compete with card content
- Consistent access: Fixed position means always accessible
- Modern pattern: Many modern carousels use side navigation

**Trade-offs:**
- Less familiar pattern for some users
- Takes up horizontal space
- Requires fixed positioning (may conflict with other fixed elements)

### 3. Why Embed Buttons in Cards?

**Decision:** Place action buttons inside mini-card footers instead of external placement.

**Rationale:**
- Contextual relevance: Buttons appear next to the step they support
- Matches Figma design: Design shows buttons within cards
- Clearer affordance: Users know which button goes with which step
- Better mobile UX: No need to scroll to find buttons

**Trade-offs:**
- Buttons may be repeated across cards
- More complex button distribution logic
- Potential for inconsistent button placement

### 4. Why Use ContentParser Utility?

**Decision:** Create a separate utility class for parsing instead of inline logic.

**Rationale:**
- Separation of concerns: Parsing logic separate from rendering
- Testability: Easier to unit test parsing logic
- Reusability: Can be used in other components if needed
- Maintainability: Centralized place to update parsing rules

**Trade-offs:**
- Additional abstraction layer
- More files to maintain
- Potential over-engineering for simple cases

### 5. Why Keep Embla Carousel?

**Decision:** Continue using Embla Carousel library instead of building custom carousel.

**Rationale:**
- Proven solution: Well-tested and maintained library
- RTL support: Built-in support for Hebrew right-to-left
- Accessibility: Handles keyboard navigation and ARIA labels
- Performance: Optimized for smooth scrolling

**Trade-offs:**
- External dependency
- Learning curve for customization
- Bundle size increase

## Performance Considerations

### Rendering Optimization

**Problem:** Rendering many mini-cards could impact performance.

**Solutions:**
1. **Virtualization:** Only render visible cards + 1 on each side
2. **Memoization:** Use `React.memo` for MiniCard component
3. **Lazy loading:** Load action button icons only when needed
4. **Debouncing:** Debounce height recalculation on resize

**Implementation:**
```typescript
const MiniCard = React.memo(({ id, content, actions }: MiniCardProps) => {
  // Component implementation
}, (prevProps, nextProps) => {
  return prevProps.id === nextProps.id && 
         prevProps.content === nextProps.content;
});
```

### Content Parsing Optimization

**Problem:** Parsing content on every render is wasteful.

**Solutions:**
1. **Memoization:** Use `useMemo` to cache parsed results
2. **Pre-processing:** Parse all instructions once on mount
3. **Caching:** Store parsed results in state or context

**Implementation:**
```typescript
const parsedMiniCards = useMemo(() => {
  return taskInstructions.map(instruction => 
    ContentParser.splitIntoMiniCards(instruction.content, instruction.actions)
  ).flat();
}, [taskInstructions]);
```

### Navigation Performance

**Problem:** Frequent navigation updates could cause jank.

**Solutions:**
1. **RequestAnimationFrame:** Use RAF for smooth animations
2. **CSS transitions:** Leverage GPU acceleration
3. **Throttling:** Throttle scroll events

**Implementation:**
```typescript
const handleScroll = useCallback(
  throttle(() => {
    updateHeight();
  }, 100),
  [updateHeight]
);
```

## Accessibility Enhancements

### Keyboard Navigation

**Requirements:**
- Arrow keys navigate between cards
- Tab key moves focus through interactive elements
- Enter/Space activates buttons
- Escape closes any open dialogs

**Implementation:**
```typescript
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        if (currentIndex < miniCards.length - 1) {
          navigateToCard(currentIndex + 1);
        }
        break;
      case 'ArrowRight':
        if (currentIndex > 0) {
          navigateToCard(currentIndex - 1);
        }
        break;
    }
  };
  
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [currentIndex, miniCards.length]);
```

### Screen Reader Support

**Requirements:**
- Announce current card number and total
- Describe navigation controls
- Read card content in logical order
- Announce state changes

**Implementation:**
```typescript
<div 
  role="region" 
  aria-label={`משימה ${taskId} - כרטיס ${currentIndex + 1} מתוך ${miniCards.length}`}
  aria-live="polite"
>
  {/* Card content */}
</div>
```

### Focus Management

**Requirements:**
- Focus moves to new card on navigation
- Focus visible on all interactive elements
- Focus trap in modals/dialogs
- Skip links for keyboard users

**Implementation:**
```typescript
const cardRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (cardRef.current) {
    cardRef.current.focus();
  }
}, [currentIndex]);
```

## Migration Strategy

### Phase 1: Create New Components (Week 1)

1. Create `MiniCard.tsx` component
2. Create `ContentParser.ts` utility
3. Create `LeftNavigationPanel.tsx` component
4. Write unit tests for each

### Phase 2: Refactor Carousel (Week 1-2)

1. Create `InstructionCarouselRefactored.tsx`
2. Integrate ContentParser
3. Integrate LeftNavigationPanel
4. Test with existing data

### Phase 3: Update Task Page (Week 2)

1. Update `3Task.tsx` to use new components
2. Remove old navigation code
3. Update styling to match Figma
4. Test all 5 tasks

### Phase 4: Polish and Test (Week 2-3)

1. Visual regression testing
2. Accessibility audit
3. Performance optimization
4. User acceptance testing

### Rollback Plan

If issues arise:
1. Keep old components in `_legacy` folder
2. Feature flag to switch between old/new
3. Gradual rollout per task (1-5)
4. Monitor error rates and user feedback

## Future Enhancements

### Potential Improvements

1. **Animation Library:** Add Framer Motion animations for card transitions
2. **Gesture Support:** Swipe gestures for mobile navigation
3. **Progress Persistence:** Save progress per mini-card, not just per task
4. **Card Bookmarking:** Allow users to bookmark specific mini-cards
5. **Print Optimization:** CSS for printing task instructions
6. **Offline Support:** Cache parsed mini-cards for offline access
7. **Customization:** Allow users to adjust text size, contrast
8. **Analytics:** Track which mini-cards users spend most time on

### Technical Debt to Address

1. **Type Safety:** Add stricter TypeScript types for content parsing
2. **Error Boundaries:** Wrap components in error boundaries
3. **Logging:** Add structured logging for debugging
4. **Documentation:** Add JSDoc comments to all functions
5. **Storybook:** Create stories for all new components
6. **E2E Tests:** Add Playwright tests for full user flows
