export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: 'income' | 'expense';
  date: string;
}

const STORAGE_KEY = 'financeTracker_transactions';

export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading transactions:', error);
  }
  
  // Return default transactions if none exist
  return [
    { id: '1', amount: 2500, description: 'Salary', category: 'Salary', type: 'income', date: '2025-08-14' },
    { id: '2', amount: 45.50, description: 'Groceries', category: 'Food', type: 'expense', date: '2025-08-13' },
    { id: '3', amount: 12.99, description: 'Netflix', category: 'Entertainment', type: 'expense', date: '2025-08-12' },
  ];
};

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions:', error);
  }
};

export const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>): Transaction => {
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0]
  };
  
  const transactions = loadTransactions();
  const updatedTransactions = [newTransaction, ...transactions];
  saveTransactions(updatedTransactions);
  
  return newTransaction;
};

export const deleteTransaction = (id: string): void => {
  const transactions = loadTransactions();
  const filteredTransactions = transactions.filter(t => t.id !== id);
  saveTransactions(filteredTransactions);
};
