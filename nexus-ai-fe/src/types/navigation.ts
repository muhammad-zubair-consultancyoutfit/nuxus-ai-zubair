// Navigation types
export interface NavItem {
  id: string;
  label: string;
  href: string;
  isActive?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
}

// Model types
export interface AIModel {
  id: string;
  name: string;
  provider: string;
  icon?: string;
  color?: string;
}

// Quick action types
export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  href?: string;
  onClick?: () => void;
}

export interface QuickActionSection {
  title: string;
  actions: QuickAction[];
}