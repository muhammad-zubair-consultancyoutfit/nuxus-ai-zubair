// Model types for marketplace
export interface AIModelDetail {
  id: string;
  name: string;
  provider: string;
  description: string;
  tags: string[];
  pricing: {
    input: number;
    output: number;
    unit: string;
  };
  contextWindow: string;
  speed: 'fast' | 'medium' | 'slow';
  bestFor: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
}

export interface AIModelCard {
  id: string;
  name: string;
  provider: string;
  description: string;
  tags: string[];
  pricing: {
    input: number;
    output: number;
    unit: string;
  };
  isFeatured?: boolean;
  isNew?: boolean;
}

// Use case types
export interface UseCase {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

// AI Lab types
export interface AILab {
  id: string;
  name: string;
  logo?: string;
  modelCount: number;
  color: string;
}

// Budget category types
export interface BudgetCategory {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  models: string[];
}

// Trending item types
export interface TrendingItem {
  id: string;
  type: 'update' | 'news' | 'highlight';
  title: string;
  description: string;
  date: string;
  modelId?: string;
}

// Model comparison types
export interface ModelComparison {
  model: string;
  lab: string;
  context: string;
  inputPrice: number;
  outputPrice: number;
  multimodal: boolean;
  speed: string;
  bestFor: string;
}