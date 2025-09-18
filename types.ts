
export enum View {
  DASHBOARD = 'DASHBOARD',
  PROFILE = 'PROFILE',
}

export interface UserProfile {
  name: string;
  email: string;
  monthlyBudget: number;
}

export interface ChatMessage {
  author: 'user' | 'ai';
  text: string;
  isLoading?: boolean;
}

export interface BudgetCategory {
  name: string;
  spent: number;
  budget: number;
}
