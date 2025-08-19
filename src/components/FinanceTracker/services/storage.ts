import { Transaction } from '../types';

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
