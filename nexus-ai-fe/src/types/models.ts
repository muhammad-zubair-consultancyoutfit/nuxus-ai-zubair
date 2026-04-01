import { AIModel } from '@/types/navigation';

export const AI_MODELS: AIModel[] = [
  { id: 'gpt-5', name: 'GPT-5', provider: 'OpenAI', color: '#10a37f' },
  { id: 'gpt-4.5', name: 'GPT-4.5', provider: 'OpenAI', color: '#10a37f' },
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', color: '#10a37f' },
  { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', color: '#10a37f' },
  { id: 'claude-opus-4', name: 'Claude Opus 4', provider: 'Anthropic', color: '#d97757' },
  { id: 'claude-sonnet-4', name: 'Claude Sonnet 4', provider: 'Anthropic', color: '#d97757' },
  { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', color: '#d97757' },
  { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', color: '#d97757' },
  { id: 'gemini-ultra', name: 'Gemini Ultra', provider: 'Google', color: '#4285f4' },
  { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google', color: '#4285f4' },
  { id: 'llama-3.1', name: 'Llama 3.1', provider: 'Meta', color: '#0082fb' },
  { id: 'llama-3', name: 'Llama 3', provider: 'Meta', color: '#0082fb' },
  { id: 'mistral-large', name: 'Mistral Large', provider: 'Mistral', color: '#ff7000' },
  { id: 'mistral-medium', name: 'Mistral Medium', provider: 'Mistral', color: '#ff7000' },
  { id: 'cohere-command', name: 'Command R+', provider: 'Cohere', color: '#39594d' },
  { id: 'perplexity-sonar', name: 'Sonar', provider: 'Perplexity', color: '#1c1c1c' },
  { id: 'deepseek-v3', name: 'DeepSeek V3', provider: 'DeepSeek', color: '#5c6bc0' },
  { id: 'qwen-2.5', name: 'Qwen 2.5', provider: 'Alibaba', color: '#ff6a00' },
];