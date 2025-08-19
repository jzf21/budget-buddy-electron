import React from 'react';
import { NewTransaction } from '../types';
import { TransactionTypeToggle } from '../components/TransactionTypeToggle';
import { CategorySelect } from '../components/CategorySelect';

interface AddTransactionTabProps {
  newTransaction: NewTransaction;
  onTransactionChange: (transaction: NewTransaction) => void;
  onAddTransaction: () => void;
}

export const AddTransactionTab: React.FC<AddTransactionTabProps> = ({
  newTransaction,
  onTransactionChange,
  onAddTransaction
}) => {
  const handleFieldChange = (field: keyof NewTransaction, value: string | 'income' | 'expense') => {
    onTransactionChange({
      ...newTransaction,
      [field]: value
    });
  };

  const isFormValid = newTransaction.amount && newTransaction.description && newTransaction.category;

  return (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-light text-white  mb-4">Add Transaction</h2>
      
      <TransactionTypeToggle 
        type={newTransaction.type}
        onChange={(type) => handleFieldChange('type', type)}
      />
      
      <input
        type="number"
        placeholder="Amount"
        step="0.01"
        value={newTransaction.amount}
        onChange={(e) => handleFieldChange('amount', e.target.value)}
        className="w-full p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
      />
      
      <input
        type="text"
        placeholder="Description"
        value={newTransaction.description}
        onChange={(e) => handleFieldChange('description', e.target.value)}
        className="w-full p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
      />
      
      <CategorySelect 
        value={newTransaction.category}
        onChange={(category) => handleFieldChange('category', category)}
        transactionType={newTransaction.type}
      />
      
      <button
        onClick={onAddTransaction}
        disabled={!isFormValid}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:text-blue-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        Add Transaction
      </button>
    </div>
  );
};
