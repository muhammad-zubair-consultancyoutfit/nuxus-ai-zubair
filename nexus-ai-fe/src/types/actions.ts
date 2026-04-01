import { ActionCard } from '@/types';

export const ACTION_CARDS: ActionCard[] = [
  {
    id: 'write-content',
    title: 'Write content',
    description: 'Generate articles, blogs, copy, and more',
    icon: 'Edit',
    href: '/write',
    color: '#6366f1',
  },
  {
    id: 'create-images',
    title: 'Create images',
    description: 'Generate and edit images with AI',
    icon: 'Image',
    href: '/images',
    color: '#ec4899',
  },
  {
    id: 'build-something',
    title: 'Build something',
    description: 'Create apps, websites, and tools',
    icon: 'Code',
    href: '/build',
    color: '#10b981',
  },
  {
    id: 'automate-work',
    title: 'Automate work',
    description: 'Streamline your workflow with AI',
    icon: 'AutoMode',
    href: '/automate',
    color: '#f59e0b',
  },
  {
    id: 'analyze-data',
    title: 'Analyze data',
    description: 'Get insights from your data',
    icon: 'Analytics',
    href: '/analyze',
    color: '#3b82f6',
  },
  {
    id: 'just-exploring',
    title: 'Just exploring',
    description: 'See what AI can do for you',
    icon: 'Explore',
    href: '/explore',
    color: '#8b5cf6',
  },
];