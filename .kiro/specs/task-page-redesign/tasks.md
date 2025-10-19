# Implementation Plan - Task Page Redesign

## Task Overview

This implementation plan breaks down the Task page redesign into discrete, manageable coding steps. Each task builds incrementally on previous work, ensuring the feature is integrated and functional at every stage.

---

## - [ ] 1. Create ContentParser utility for splitting instruction cards

Create a new utility class that parses instruction content and splits it into mini-cards based on numbered lists and Hebrew markers (טיפ, שימו לב).

- [ ] 1.1 Create ContentParser.ts file in src/lib directory
  - Define ParsedMiniCard interface with id, content, cardNumber, actions, isSpecialType, originalCardId
  - Create ContentParser class with static methods
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 1.2 Implement splitIntoMiniCards method
  - Accept content string and optional actions array
  - Return array of ParsedMiniCard objects
  - Handle empty or null content gracefully
  - _Requirements: 5.1, 5.5_

- [ ] 1.3 Implement hasNumberedList detection method
  - Use regex pattern `/(\d+)\.\s+/g` to detect numbered lists
  - Return boolean indicating presence of numbered items
  - _Requirements: 5.1_

- [ ] 1.4 Implement extractNumberedItems method
  - Split content at each numbered item (1., 2., 3., etc.)
  - Preserve HTML formatting within each item
  - Return array of objects with number and content
  - Handle edge cases (missing numbers, non-sequential)
  - _Requirements: 5.1, 5.4_

- [ ] 1.5 Implement detectSpecialMarker method
  - Check if content starts with "טיפ קטן לדרך" or "שימו לב"
  - Return 'tip', 'attention', or null
  - _Requirements: 5.2, 5.3_

- [ ] 1.6 Implement distributeActions method
  - Assign actions to appropriate mini-cards
  - Default: assign all actions to last mini-card
  - Handle single mini-card case (assign all actions)
  - _Requirements: 5.5_

- [ ] 1.7 Add error handling and fallback logic
  - Wrap parsing in try-catch blocks
  - Return single card with original content on error
  - Log errors to console with content snippet
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ]* 1.8 Write unit tests for ContentParser
  - Test numbered list splitting
  - Test special marker detection
  - Test HTML preservation
  - Test action distribution
  - Test error handling
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

---

## - [ ] 2. Create MiniCard component

Build a new component to render individual mini-cards with gradient background, content, and embedded action buttons.

- [ ] 2.1 Create MiniCard.tsx file in src/components directory
  - Define MiniCardProps interface
  - Create functional component with props destructuring
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ] 2.2 Implement card structure with gradient background
  - Apply linear gradient from rgb(88, 87, 225) to rgb(62, 116, 212)
  - Set border radius to 22px
  - Add shadow-md for depth
  - Set max-width to 603px
  - _Requirements: 2.1, 2.2, 2.3_

- [ ] 2.3 Implement optional number badge display
  - Show circular badge in top-left corner if cardNumber provided
  - Style: 32px diameter, primary background, white text, bold font
  - Position: absolute, top-4, left-4 (RTL adjusted)
  - _Requirements: 1.3_

- [ ] 2.4 Implement content rendering with HTML support
  - Use dangerouslySetInnerHTML for HTML content
  - Apply RTL text direction
  - Use Rubik Medium font at 24px
  - Add padding: 24px
  - _Requirements: 1.1, 1.2, 2.5_

- [ ] 2.5 Implement action buttons footer
  - Render buttons only if actions array provided
  - Use AnimatedButton component for each action
  - Apply color from ACTION_BUTTON_COLOR_CLASSES
  - Arrange buttons horizontally with gap-2
  - Handle link actions (open in new tab)
  - Handle download actions (trigger file download)
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ] 2.6 Implement special card type styling
  - Add distinct styling for 'tip' type cards (light yellow background overlay)
  - Add distinct styling for 'attention' type cards (light orange background overlay)
  - Maintain gradient background with overlay
  - _Requirements: 1.1, 1.2_

- [ ] 2.7 Add accessibility attributes
  - Add role="article" to card container
  - Add aria-label describing card content
  - Ensure buttons have proper aria-labels
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ]* 2.8 Write unit tests for MiniCard
  - Test content rendering with HTML
  - Test number badge display
  - Test action button rendering
  - Test special type styling
  - Test accessibility attributes
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

---

## - [ ] 3. Create LeftNavigationPanel component

Build a new component for vertical navigation controls positioned on the left side of the viewport.

- [ ] 3.1 Create LeftNavigationPanel.tsx file in src/components directory
  - Define LeftNavigationPanelProps interface
  - Create functional component with props
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [ ] 3.2 Implement fixed positioning layout
  - Position: fixed at left: 2rem
  - Vertical centering: top: 50%, transform: translateY(-50%)
  - Z-index: 50
  - Background: bg-white/80 with backdrop-blur
  - Border radius: 16px
  - Padding: 16px
  - Shadow: shadow-lg
  - _Requirements: 3.1, 3.7_

- [ ] 3.3 Implement arrow button controls
  - Create previous arrow button (up arrow)
  - Create next arrow button (down arrow)
  - Size: 48px × 48px
  - Background: bg-blue-100 hover bg-blue-200
  - Icon color: text-blue-700
  - Border radius: rounded-full
  - Margin between arrows: 16px
  - _Requirements: 3.1, 3.3, 3.5, 3.6_

- [ ] 3.4 Implement conditional arrow visibility
  - Hide previous arrow when currentIndex === 0
  - Hide next arrow when currentIndex === totalCards - 1
  - Use conditional rendering or opacity transition
  - _Requirements: 3.5, 3.6_

- [ ] 3.5 Implement vertical dot indicators
  - Render dot for each card
  - Size: 12px × 12px
  - Active: bg-primary
  - Inactive: bg-primary/30
  - Vertical spacing: 8px gap
  - Transition: transition-all duration-200
  - Hover: scale to 1.2
  - _Requirements: 3.2, 3.4_

- [ ] 3.6 Implement navigation event handlers
  - Handle arrow button clicks (call onNext/onPrevious)
  - Handle dot indicator clicks (call onNavigate with index)
  - Prevent navigation beyond boundaries
  - _Requirements: 3.3, 3.4_

- [ ] 3.7 Add accessibility attributes
  - Add aria-labels to arrow buttons in Hebrew
  - Add aria-label to each dot indicator
  - Set aria-current="true" on active dot
  - Add role="navigation" to container
  - _Requirements: 7.1, 7.2, 7.3_

- [ ]* 3.8 Write unit tests for LeftNavigationPanel
  - Test arrow visibility based on currentIndex
  - Test dot indicator highlighting
  - Test navigation callbacks
  - Test accessibility attributes
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

---

## - [ ] 4. Create InstructionCarouselRefactored component

Refactor the existing InstructionCarousel to work with mini-cards and integrate with LeftNavigationPanel.

- [ ] 4.1 Create InstructionCarouselRefactored.tsx file in src/components directory
  - Define InstructionCarouselRefactoredProps interface
  - Import and configure Embla Carousel
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 4.2 Implement carousel state management
  - useState for currentIndex
  - useState for viewportHeight
  - useEmblaCarousel hook with RTL configuration
  - _Requirements: 6.1, 6.2, 6.5_

- [ ] 4.3 Implement height calculation logic
  - Create updateHeight callback
  - Calculate height based on current card content
  - Include safety margin for spacing
  - Memoize calculation with useCallback
  - _Requirements: 6.1, 6.4_

- [ ] 4.4 Implement card selection handler
  - Create onSelect callback
  - Update currentIndex state
  - Call updateHeight
  - Dispatch custom 'instructionCardChange' event
  - _Requirements: 6.2, 6.5_

- [ ] 4.5 Implement Embla event listeners
  - Listen to 'select' event
  - Call onSelect on initialization
  - Clean up listeners on unmount
  - _Requirements: 6.2, 6.5_

- [ ] 4.6 Implement window resize handler
  - Listen to window resize events
  - Recalculate height on resize
  - Debounce resize handler
  - Clean up listener on unmount
  - _Requirements: 6.3_

- [ ] 4.7 Implement carousel rendering
  - Render Embla viewport with dynamic height
  - Map mini-cards to MiniCard components
  - Apply smooth height transition (200ms ease)
  - Center cards in viewport
  - _Requirements: 6.1, 6.5_

- [ ] 4.8 Integrate LeftNavigationPanel
  - Pass currentIndex and totalCards
  - Implement onNavigate callback
  - Implement onNext callback (emblaApi.scrollNext)
  - Implement onPrevious callback (emblaApi.scrollPrev)
  - _Requirements: 3.1, 3.3, 6.5_

- [ ] 4.9 Add keyboard navigation support
  - Listen to keydown events
  - Handle ArrowLeft (next in RTL)
  - Handle ArrowRight (previous in RTL)
  - Prevent default browser scrolling
  - _Requirements: 7.4_

- [ ]* 4.10 Write integration tests for carousel
  - Test card navigation
  - Test height updates
  - Test keyboard navigation
  - Test event dispatching
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

---

## - [ ] 5. Update Task page to use new components

Integrate the new components into the existing Task page and update styling to match Figma design.

- [ ] 5.1 Update 3Task.tsx imports
  - Import ContentParser utility
  - Import MiniCard component
  - Import InstructionCarouselRefactored
  - Remove old InstructionCarousel import
  - _Requirements: 1.1, 2.1, 3.1, 4.1_

- [ ] 5.2 Parse task instructions into mini-cards
  - Create useMemo hook to parse RAW_TASK_INSTRUCTIONS
  - Call ContentParser.splitIntoMiniCards for each instruction
  - Flatten results into single array of mini-cards
  - Store in state or pass directly to carousel
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 5.3 Replace InstructionCarousel with InstructionCarouselRefactored
  - Pass parsed mini-cards instead of original instructions
  - Update onCardChange handler if needed
  - Remove old carousel-specific code
  - _Requirements: 6.1, 6.2, 6.5_

- [ ] 5.4 Update page background styling
  - Add plexus network background image
  - Set background to cover entire viewport
  - Ensure background doesn't interfere with content
  - _Requirements: 2.3_

- [ ] 5.5 Update header section styling
  - Create white header bar (full width, 127px height)
  - Style task title with Rubik Bold 48px
  - Apply right-aligned Hebrew text
  - Match Figma color: rgb(25, 40, 70)
  - _Requirements: 2.4, 2.7_

- [ ] 5.6 Update task description styling
  - Use Rubik Medium 24px
  - Apply right-aligned Hebrew text
  - Add appropriate spacing below header
  - _Requirements: 2.5_

- [ ] 5.7 Remove old action button rendering code
  - Delete getTaskButtons function
  - Remove external button placement logic
  - Buttons now handled by MiniCard component
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ] 5.8 Update task list sidebar styling
  - Ensure sidebar doesn't overlap with left navigation
  - Adjust positioning if needed
  - Maintain existing functionality
  - _Requirements: 3.7_

- [ ] 5.9 Test all 5 tasks with new components
  - Verify Task 1 renders correctly
  - Verify Task 2 renders correctly
  - Verify Task 3 renders correctly
  - Verify Task 4 renders correctly
  - Verify Task 5 renders correctly
  - Check mini-card splitting for each task
  - Verify action buttons appear in correct cards
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 3.1, 4.1_

---

## - [ ] 6. Add responsive design and mobile optimizations

Ensure the redesigned Task page works well on mobile devices and smaller screens.

- [ ] 6.1 Implement responsive left navigation panel
  - Hide left panel on mobile (< 768px)
  - Show bottom navigation on mobile instead
  - Use media queries or Tailwind responsive classes
  - _Requirements: 3.1, 3.7_

- [ ] 6.2 Implement responsive mini-card sizing
  - Reduce max-width on mobile (100% - padding)
  - Adjust padding for smaller screens
  - Ensure text remains readable
  - _Requirements: 2.1, 2.2, 2.3_

- [ ] 6.3 Implement responsive typography
  - Scale down font sizes on mobile
  - Maintain readability and hierarchy
  - Use Tailwind responsive text classes
  - _Requirements: 2.4, 2.5_

- [ ] 6.4 Add touch gesture support
  - Enable swipe gestures for card navigation
  - Configure Embla for touch events
  - Test on mobile devices
  - _Requirements: 6.5_

- [ ] 6.5 Test on multiple screen sizes
  - Test on mobile (320px - 767px)
  - Test on tablet (768px - 1023px)
  - Test on desktop (1024px+)
  - Verify layout doesn't break
  - _Requirements: 2.1, 2.2, 2.3, 3.1, 6.1, 6.3_

---

## - [ ] 7. Implement accessibility enhancements

Add comprehensive accessibility features to ensure the Task page is usable by all users.

- [ ] 7.1 Add ARIA labels and roles
  - Add role="region" to carousel
  - Add aria-label describing current card and total
  - Add aria-live="polite" for dynamic updates
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 7.2 Implement focus management
  - Move focus to new card on navigation
  - Add visible focus indicators
  - Ensure tab order is logical
  - _Requirements: 7.5_

- [ ] 7.3 Add keyboard shortcuts documentation
  - Create help tooltip or modal
  - Document arrow key navigation
  - Document tab navigation
  - _Requirements: 7.4_

- [ ] 7.4 Test with screen readers
  - Test with NVDA (Windows)
  - Test with JAWS (Windows)
  - Test with VoiceOver (Mac/iOS)
  - Verify announcements are clear
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 7.5 Run accessibility audit
  - Use axe DevTools
  - Use Lighthouse accessibility score
  - Fix any issues found
  - Aim for WCAG 2.1 AA compliance
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

---

## - [ ] 8. Performance optimization and testing

Optimize rendering performance and add comprehensive tests.

- [ ] 8.1 Implement React.memo for MiniCard
  - Memoize MiniCard component
  - Add custom comparison function
  - Verify re-renders are minimized
  - _Requirements: 2.1_

- [ ] 8.2 Optimize content parsing with useMemo
  - Wrap ContentParser calls in useMemo
  - Add proper dependencies
  - Verify parsing only happens when needed
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ] 8.3 Implement debouncing for resize handler
  - Use lodash debounce or custom implementation
  - Set debounce delay to 100ms
  - Verify smooth resize behavior
  - _Requirements: 6.3_

- [ ] 8.4 Add error boundaries
  - Wrap carousel in error boundary
  - Wrap mini-cards in error boundary
  - Display fallback UI on error
  - Log errors for debugging
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [ ]* 8.5 Write E2E tests with Playwright
  - Test full task completion flow
  - Test navigation between tasks
  - Test action button clicks
  - Test keyboard navigation
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 6.1, 6.2, 6.5_

- [ ]* 8.6 Run performance profiling
  - Use React DevTools Profiler
  - Identify slow renders
  - Optimize as needed
  - Verify 60fps scrolling
  - _Requirements: 6.1, 6.5_

---

## - [ ] 9. Visual regression testing and polish

Ensure the redesigned page matches the Figma design pixel-perfectly.

- [ ] 9.1 Set up visual regression testing
  - Configure Percy or Chromatic
  - Create baseline screenshots
  - Set up CI integration
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

- [ ] 9.2 Compare against Figma design
  - Export Figma frames as images
  - Overlay screenshots for comparison
  - Identify and fix discrepancies
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

- [ ] 9.3 Fine-tune spacing and alignment
  - Verify padding matches Figma (24px)
  - Verify margins match Figma
  - Verify border radius matches Figma (22px)
  - _Requirements: 2.2, 2.3_

- [ ] 9.4 Fine-tune colors and gradients
  - Verify gradient colors match exactly
  - Verify text colors match Figma
  - Verify background colors match Figma
  - _Requirements: 2.1, 2.4, 2.5_

- [ ] 9.5 Fine-tune typography
  - Verify font families (Rubik)
  - Verify font sizes (48px, 24px)
  - Verify font weights (Bold, Medium)
  - Verify line heights
  - _Requirements: 2.4, 2.5_

- [ ] 9.6 Add smooth animations and transitions
  - Add card entrance animations
  - Add button hover animations
  - Add navigation transition animations
  - Ensure 60fps performance
  - _Requirements: 6.1, 6.5_

---

## - [ ] 10. Documentation and cleanup

Document the changes and clean up old code.

- [ ] 10.1 Update component documentation
  - Add JSDoc comments to ContentParser
  - Add JSDoc comments to MiniCard
  - Add JSDoc comments to LeftNavigationPanel
  - Add JSDoc comments to InstructionCarouselRefactored
  - _Requirements: 1.1, 2.1, 3.1, 4.1_

- [ ] 10.2 Create Storybook stories
  - Create story for MiniCard with variants
  - Create story for LeftNavigationPanel
  - Create story for InstructionCarouselRefactored
  - _Requirements: 1.1, 2.1, 3.1, 4.1_

- [ ] 10.3 Update README with new features
  - Document mini-card splitting logic
  - Document left navigation panel
  - Document action button integration
  - Add screenshots of new design
  - _Requirements: 1.1, 2.1, 3.1, 4.1_

- [ ] 10.4 Remove old InstructionCarousel component
  - Move to _legacy folder or delete
  - Update imports across codebase
  - Verify no references remain
  - _Requirements: 4.1_

- [ ] 10.5 Clean up unused code and comments
  - Remove debug console.logs
  - Remove commented-out code
  - Remove unused imports
  - Format code with Prettier
  - _Requirements: All_

- [ ] 10.6 Create migration guide
  - Document breaking changes
  - Provide before/after examples
  - List new dependencies
  - Explain rollback procedure
  - _Requirements: All_
