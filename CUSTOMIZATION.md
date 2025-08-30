colors - in css the chat-bubble-user class
in chatinterface the specific bubble color
icon names - ? is sealquest


# Customization Guide

## Background Images
Background images for each bot can be customized in `src/pages/Process.tsx`. Look for the `BOT_BACKGROUNDS` constant:

```typescript
const BOT_BACKGROUNDS = {
  question: "/path-to-image.png",
  creativity: "/path-to-image.png",
  decision: "/path-to-image.png",
  refinement: "/path-to-image.png"
};
```

To change a background:
1. Add your image to the `public/` directory
2. Update the corresponding path in `BOT_BACKGROUNDS`

## Icons
Icons are imported from `lucide-react`. To change an icon:
1. Open the relevant component file
2. Find the icon import at the top
3. Replace with a different icon from lucide-react

Current icon usage:
- Questions Bot: `<HelpCircle />`
- Creativity Bot: `<Lightbulb />`
- Decision Bot: `<BarChart3 />`
- Refinement Bot: `<Sparkles />`

## Emojis
Emojis are used in various text elements. To change them:
1. Find the text in the relevant component file
2. Replace the emoji with your preferred one

Main emoji locations:
- Challenge cards (src/components/ChallengeCard.tsx)
- Headers (various components)
- Button labels (various components)
