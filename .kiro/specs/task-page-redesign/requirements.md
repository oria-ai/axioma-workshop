# Requirements Document - Task Page Redesign

## Introduction

This document outlines the requirements for refactoring the Task page (3Task.tsx) to match the Figma design specifications (PART 1_1 through PART 1_5). The redesign focuses on improving the visual presentation, card structure, and navigation layout to align with the design system.

## Glossary

- **Task Page**: The page component located at `src/pages/3Task.tsx` that displays instructional content for workshop tasks
- **Instruction Card**: A single card containing task instructions, currently managed by InstructionCarousel
- **Mini-Card**: A smaller card component that will be created by splitting larger instruction cards based on content markers
- **Carousel Navigation**: The UI controls (arrows and dots) that allow users to navigate between cards
- **Action Button**: Interactive buttons that link to external tools or download files
- **Content Marker**: Hebrew text indicators (טיפ, שימו לב) that signal where content should be split into separate mini-cards
- **Gradient Card**: A card with a linear gradient background matching the Figma design specifications

## Requirements

### Requirement 1: Card Structure Redesign

**User Story:** As a workshop participant, I want task instructions broken into smaller, digestible cards so that I can focus on one specific action at a time.

#### Acceptance Criteria

1. WHEN THE System analyzes instruction content, THE System SHALL identify numbered list items (1., 2., 3., etc.) as separate mini-card boundaries
2. WHEN THE System encounters Hebrew markers "טיפ" or "שימו לב", THE System SHALL create a base container for multi-card grouping
3. WHEN THE System splits content into mini-cards, THE System SHALL preserve the original card numbering and styling
4. WHEN A mini-card contains bold text headers, THE System SHALL maintain the bold formatting in the split content
5. WHEN THE System creates mini-cards, THE System SHALL ensure each mini-card has a unique identifier for navigation

### Requirement 2: Visual Design Alignment

**User Story:** As a workshop participant, I want the task page to match the professional design system so that the experience feels cohesive and polished.

#### Acceptance Criteria

1. WHEN A gradient card is rendered, THE System SHALL apply a linear gradient from rgb(88, 87, 225) at 0% to rgb(62, 116, 212) at 100%
2. WHEN THE card background is displayed, THE System SHALL use a corner radius of 22px matching the Figma specification
3. WHEN THE page background is rendered, THE System SHALL display the plexus network technology background image
4. WHEN THE header section is displayed, THE System SHALL use Rubik Bold font at 48px for the main title
5. WHEN THE instruction text is rendered, THE System SHALL use Rubik Medium font at 24px with right-aligned Hebrew text
6. WHEN THE card container is displayed, THE System SHALL have dimensions of 603px width by 310px height as specified in the design
7. WHEN THE white header bar is rendered, THE System SHALL span the full width (1920px) with a height of 127px

### Requirement 3: Navigation Repositioning

**User Story:** As a workshop participant, I want the carousel navigation on the left side so that it doesn't interfere with the card content and matches the design layout.

#### Acceptance Criteria

1. WHEN THE carousel navigation is rendered, THE System SHALL position arrow controls on the left side of the viewport
2. WHEN THE dot indicators are displayed, THE System SHALL position them vertically on the left side below the arrows
3. WHEN THE user clicks a navigation arrow, THE System SHALL smoothly transition to the next or previous card
4. WHEN THE user clicks a dot indicator, THE System SHALL navigate directly to the corresponding card
5. WHEN THE carousel is on the first card, THE System SHALL hide or disable the previous arrow
6. WHEN THE carousel is on the last card, THE System SHALL hide or disable the next arrow
7. WHEN THE navigation is positioned, THE System SHALL maintain a fixed position relative to the viewport for consistent access

### Requirement 4: Button Integration

**User Story:** As a workshop participant, I want action buttons embedded within their relevant mini-cards so that I can immediately access the tools I need for each specific step.

#### Acceptance Criteria

1. WHEN A mini-card contains action button configuration, THE System SHALL render the buttons within the mini-card footer
2. WHEN THE action buttons are displayed, THE System SHALL use the color scheme defined in ACTION_BUTTON_COLOR_CLASSES
3. WHEN A link button is rendered, THE System SHALL display the ExternalLink icon and open links in a new tab
4. WHEN A download button is rendered, THE System SHALL display the FileDown icon and trigger file download
5. WHEN multiple buttons exist in a mini-card, THE System SHALL arrange them horizontally with appropriate spacing
6. WHEN THE buttons are styled, THE System SHALL use rounded corners and hover effects matching the design system

### Requirement 5: Content Parsing Logic

**User Story:** As a developer, I want a robust content parsing system so that instruction cards are automatically split into mini-cards based on content structure.

#### Acceptance Criteria

1. WHEN THE System parses instruction content, THE System SHALL detect numbered list patterns using regex (1\\., 2\\., 3\\., etc.)
2. WHEN THE System encounters a "טיפ קטן לדרך" marker, THE System SHALL create a special tip-style mini-card
3. WHEN THE System encounters a "שימו לב" marker, THE System SHALL create a special attention-style mini-card
4. WHEN THE content contains HTML bold tags, THE System SHALL preserve the formatting in the split content
5. WHEN THE System splits content, THE System SHALL maintain the association between content and action buttons
6. WHEN THE parsing is complete, THE System SHALL return an array of mini-card objects with content, styling, and actions

### Requirement 6: Responsive Carousel Behavior

**User Story:** As a workshop participant, I want the carousel to adapt smoothly to content changes so that the viewing experience remains consistent.

#### Acceptance Criteria

1. WHEN THE carousel height changes, THE System SHALL animate the transition over 200ms with ease timing
2. WHEN A new card is selected, THE System SHALL dispatch a custom event for parent components to track progress
3. WHEN THE window is resized, THE System SHALL recalculate card heights and update the viewport
4. WHEN THE carousel initializes, THE System SHALL set the height based on the first card's content
5. WHEN THE user navigates between cards, THE System SHALL maintain smooth scrolling with RTL direction support

### Requirement 7: Accessibility and Interaction

**User Story:** As a workshop participant with accessibility needs, I want proper ARIA labels and keyboard navigation so that I can use the task page effectively.

#### Acceptance Criteria

1. WHEN THE dot indicators are rendered, THE System SHALL include aria-label attributes describing the slide number
2. WHEN A dot indicator is active, THE System SHALL set aria-current to "true"
3. WHEN THE navigation buttons are rendered, THE System SHALL include descriptive aria-labels in Hebrew
4. WHEN THE user uses keyboard navigation, THE System SHALL support arrow keys for card navigation
5. WHEN THE focus moves between elements, THE System SHALL provide visible focus indicators

### Requirement 8: State Management and Persistence

**User Story:** As a workshop participant, I want my progress tracked so that I can see which tasks I've completed.

#### Acceptance Criteria

1. WHEN THE user completes a task, THE System SHALL mark it as completed in localStorage
2. WHEN THE page loads, THE System SHALL retrieve completed tasks from localStorage
3. WHEN THE user navigates to the next task, THE System SHALL save the current task as completed
4. WHEN THE completed tasks are displayed, THE System SHALL show a visual indicator (checkmark) on completed items
5. WHEN THE user returns to a completed task, THE System SHALL maintain the completion status
