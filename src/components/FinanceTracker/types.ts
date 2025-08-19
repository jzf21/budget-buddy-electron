export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: 'income' | 'expense';
  date: string;
}

export interface NewTransaction {
  amount: string;
  description: string;
  category: string;
  type: 'income' | 'expense';
}

export type TabType = 'overview' | 'add' | 'history'| 'chat';
