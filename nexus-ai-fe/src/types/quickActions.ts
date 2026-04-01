import { QuickActionSection } from '@/types/navigation';

export const QUICK_ACTION_SECTIONS: QuickActionSection[] = [
  {
    title: 'Navigation & Tools',
    actions: [
      { id: 'marketplace', label: 'Browse Marketplace', icon: 'Store' },
      { id: 'build-agent', label: 'Build an Agent', icon: 'SmartToy' },
      { id: 'guide', label: 'How to use Guide', icon: 'MenuBook' },
      { id: 'prompts', label: 'Prompt Engineering', icon: 'AutoFixHigh' },
      { id: 'pricing', label: 'View Pricing', icon: 'Payments' },
      { id: 'analysis', label: 'AI Models Analysis', icon: 'Analytics' },
    ],
  },
  {
    title: 'Create & Generate',
    actions: [
      { id: 'create-image', label: 'Create image', icon: 'Image' },
      { id: 'generate-audio', label: 'Generate audio', icon: 'GraphicEq' },
      { id: 'create-video', label: 'Create video', icon: 'Videocam' },
      { id: 'create-slides', label: 'Create slides', icon: 'Slideshow' },
      { id: 'create-infographics', label: 'Create infographics', icon: 'BarChart' },
      { id: 'create-quiz', label: 'Create quiz', icon: 'Quiz' },
      { id: 'create-flashcards', label: 'Create flashcards', icon: 'Style' },
      { id: 'create-mindmap', label: 'Create mind map', icon: 'AccountTree' },
    ],
  },
  {
    title: 'Analyze & Write',
    actions: [
      { id: 'analyze-data', label: 'Analyze data', icon: 'Assessment' },
      { id: 'write-content', label: 'Write content', icon: 'Edit' },
      { id: 'code-gen', label: 'Code generation', icon: 'Code' },
      { id: 'doc-analysis', label: 'Document analysis', icon: 'Description' },
      { id: 'translate', label: 'Translate', icon: 'Translate' },
    ],
  },
];