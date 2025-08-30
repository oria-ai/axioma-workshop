// Import prompts as raw text
import questionPrompt from './questionbot.txt';
import creativityPrompt from './creativitybot.txt';
import decisionPrompt from './decisionbot.txt';
import refinementPrompt from './refinementbot.txt';

// Export prompts object keyed by bot type
export const botPrompts = {
  question: questionPrompt,
  creativity: creativityPrompt,
  decision: decisionPrompt,
  refinement: refinementPrompt
};

// Export individual prompts
export { 
  questionPrompt,
  creativityPrompt,
  decisionPrompt,
  refinementPrompt
}; 