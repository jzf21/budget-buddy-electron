import React from 'react';

interface TransactionTypeToggleProps {
  type: 'income' | 'expense';
  onChange: (type: 'income' | 'expense') => void;
}

export const TransactionTypeToggle: React.FC<TransactionTypeToggleProps> = ({ type, onChange }) => {
  return (
    <div className="flex bg-white/50 rounded-lg p-1 border border-white0">
      <button
        onClick={() => onChange('expense')}
        className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
          type === 'expense' 
            ? 'bg-red-500 text-white' 
            : 'text-white hover:text-white/60'
        }`}
      >
        Expense
      </button>
      <button
        onClick={() => onChange('income')}
        className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
          type === 'income' 
            ? 'bg-green-600 text-white/60' 
            : 'text-white hover:text-white/60'
        }`}
      >
        Income
      </button>
    </div>
  );
};
