import React from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils';

interface TransactionCardProps {
  transaction: Transaction;
  onDelete?: (id: string) => void;
  showDeleteButton?: boolean;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({ 
  transaction, 
  onDelete, 
  showDeleteButton = false 
}) => {
  return (
    <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium text-white">{transaction.description}</span>
            <span
              className={`font-semibold ${
                transaction.type === "income" ? "text-emerald-300" : "text-red-300"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"}${transaction.amount.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/70">{transaction.category}</span>
            <span className="text-sm text-white/50">{transaction.date}</span>
          </div>
        </div>
        {onDelete && (
          <button
            onClick={() => onDelete(transaction.id)}
            className="ml-3 p-2 text-white/60 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all backdrop-blur-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};
