import { AIModelCard, AILab, UseCase, BudgetCategory, TrendingItem, ModelComparison } from './marketplace';

// Featured Models
export const FEATURED_MODELS: AIModelCard[] = [
  {
    id: 'gpt-5',
    name: 'GPT-5',
    provider: 'OpenAI',
    description: 'Most capable model for complex reasoning, analysis, and creative tasks.',
    tags: ['Advanced', 'Reasoning', 'Creative'],
    pricing: { input: 0.03, output: 0.06, unit: '1K tokens' },
    isFeatured: true,
    isNew: true,
  },
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4',
    provider: 'Anthropic',
    description: 'Exceptional at complex analysis, nuanced content creation, and detailed writing.',
    tags: ['Analysis', 'Writing', 'Nuanced'],
    pricing: { input: 0.015, output: 0.075, unit: '1K tokens' },
    isFeatured: true,
  },
  {
    id: 'gemini-ultra',
    name: 'Gemini Ultra',
    provider: 'Google',
    description: 'Multimodal capabilities with strong performance across text, images, and code.',
    tags: ['Multimodal', 'Code', 'Vision'],
    pricing: { input: 0.0125, output: 0.05, unit: '1K tokens' },
    isFeatured: true,
  },
  {
    id: 'claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    description: 'Balanced performance and cost for everyday tasks with strong reasoning.',
    tags: ['Balanced', 'Fast', 'Reasoning'],
    pricing: { input: 0.003, output: 0.015, unit: '1K tokens' },
    isFeatured: true,
    isNew: true,
  },
  {
    id: 'llama-3.1',
    name: 'Llama 3.1',
    provider: 'Meta',
    description: 'Open-source model with excellent performance for various tasks.',
    tags: ['Open Source', 'Versatile', 'Free Tier'],
    pricing: { input: 0, output: 0, unit: 'Free' },
    isFeatured: true,
  },
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Fast and efficient for most tasks with improved instruction following.',
    tags: ['Fast', 'Efficient', 'General'],
    pricing: { input: 0.01, output: 0.03, unit: '1K tokens' },
    isFeatured: true,
  },
];

// AI Labs
export const AI_LABS: AILab[] = [
  { id: 'openai', name: 'OpenAI', modelCount: 3, color: '#10a37f' },
  { id: 'anthropic', name: 'Anthropic', modelCount: 3, color: '#d97757' },
  { id: 'google', name: 'Google DeepMind', modelCount: 5, color: '#4285f4' },
  { id: 'xai', name: 'xAI (Grok)', modelCount: 2, color: '#1f2937' },
  { id: 'deepseek', name: 'DeepSeek', modelCount: 3, color: '#5c6bc0' },
  { id: 'meta', name: 'Meta (Llama)', modelCount: 2, color: '#0082fb' },
  { id: 'qwen', name: 'Alibaba (Qwen)', modelCount: 2, color: '#f59e0b' },
  { id: 'mistral', name: 'Mistral', modelCount: 2, color: '#ff7000' },
];

// Use Cases
export const USE_CASES: UseCase[] = [
  { id: 'code-gen', title: 'Code Generation', description: 'Generate, explain, and debug code', icon: 'Code', href: '/use-cases/code' },
  { id: 'image-gen', title: 'Image Generation', description: 'Create and edit images with AI', icon: 'Image', href: '/use-cases/image' },
  { id: 'ai-agents', title: 'AI Agents', description: 'Build autonomous AI agents', icon: 'SmartToy', href: '/use-cases/agents' },
  { id: 'doc-analysis', title: 'Document Analysis', description: 'Extract insights from documents', icon: 'Description', href: '/use-cases/docs' },
  { id: 'video-gen', title: 'Video Generation', description: 'Create short and long-form videos', icon: 'Video', href: '/use-cases/video' },
  { id: 'audio-voice', title: 'Voice & Audio', description: 'Generate speech, clone voice, and transcribe', icon: 'Audio', href: '/use-cases/audio' },
  { id: 'translation', title: 'Translation', description: 'Localise content and support multilingual workflows', icon: 'Translate', href: '/use-cases/translation' },
  { id: 'research', title: 'Math & Research', description: 'Solve advanced tasks and deep reasoning problems', icon: 'Analytics', href: '/use-cases/research' },
];

// Budget Categories
export const BUDGET_CATEGORIES: BudgetCategory[] = [
  {
    id: 'free',
    title: 'Free & Open Source',
    description: 'Self-hosted models with zero API cost',
    priceRange: 'Free',
    models: ['Llama 4 Maverick', 'Llama 4 Scout', 'DeepSeek-V3'],
  },
  {
    id: 'budget',
    title: 'Budget',
    description: 'Best performance per dollar',
    priceRange: 'Under $0.50 / 1M',
    models: ['Gemini 3.1 Flash-Lite', 'Mistral Medium', 'Nemotron Nano'],
  },
  {
    id: 'mid-range',
    title: 'Mid-Range',
    description: 'Balanced quality and cost',
    priceRange: '$1-$5 / 1M',
    models: ['Claude Sonnet 4.6', 'Gemini 3.1 Pro', 'GPT-5.4'],
  },
  {
    id: 'premium',
    title: 'Premium',
    description: 'Top-tier quality for demanding workloads',
    priceRange: '$5+ / 1M',
    models: ['Claude Opus 4.6', 'Sora 2 Pro', 'gpt-image-1.5'],
  },
];

// Trending Items
export const TRENDING_ITEMS: TrendingItem[] = [
  {
    id: 't1',
    type: 'update',
    title: 'Claude Opus 4.6 & Sonnet 4.6',
    description: 'Adaptive Thinking and 1M token context push agentic coding forward.',
    date: '2026-03-29',
    modelId: 'claude-opus-4',
  },
  {
    id: 't2',
    type: 'news',
    title: 'Gemini 3.1 Pro - Thought Signatures',
    description: '5M context and improved reasoning transparency for long document work.',
    date: '2026-03-27',
    modelId: 'gemini-ultra',
  },
  {
    id: 't3',
    type: 'highlight',
    title: 'GPT-5.4 - Native Computer-Use Agents',
    description: 'OpenAI adds browser/app/file operation capabilities to flagship model.',
    date: '2026-03-25',
    modelId: 'gpt-5',
  },
  {
    id: 't4',
    type: 'update',
    title: 'Grok-4-1 Fast 4-Agent Architecture',
    description: 'Real-time analysis boosted by multi-agent execution and web freshness.',
    date: '2026-03-23',
    modelId: 'gpt-4-turbo',
  },
];

// Model Comparison Table
export const MODEL_COMPARISON: ModelComparison[] = [
  { model: 'GPT-5.4', lab: 'OpenAI', context: '200K', inputPrice: 30, outputPrice: 60, multimodal: true, speed: 'Fast', bestFor: 'Computer-use agents' },
  { model: 'Claude Opus 4.6', lab: 'Anthropic', context: '1M', inputPrice: 15, outputPrice: 75, multimodal: true, speed: 'Medium', bestFor: 'Coding and deep analysis' },
  { model: 'Gemini 3.1 Pro', lab: 'Google', context: '5M', inputPrice: 7, outputPrice: 21, multimodal: true, speed: 'Fast', bestFor: 'Ultra-long documents' },
  { model: 'Grok-4-1', lab: 'xAI', context: '2M', inputPrice: 12, outputPrice: 36, multimodal: true, speed: 'Fast', bestFor: 'Real-time analysis' },
  { model: 'Qwen3-Max', lab: 'Alibaba', context: '1M', inputPrice: 4, outputPrice: 12, multimodal: true, speed: 'Medium', bestFor: 'Multilingual workloads' },
  { model: 'Llama 4 Maverick', lab: 'Meta', context: '1M', inputPrice: 0, outputPrice: 0, multimodal: true, speed: 'Fast', bestFor: 'Open-source deployments' },
];

// Hero Suggestions
export const HERO_SUGGESTIONS = [
  'Code generation',
  'Image creation',
  'Document analysis',
  'Content writing',
  'Data analysis',
  'AI agents',
];