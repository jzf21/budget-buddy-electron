import React from 'react';
import { Transaction } from '../types';
import { TransactionCard } from '../components/TransactionCard';
import { EmptyState } from '../components/EmptyState';

interface HistoryTabProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({ transactions, onDeleteTransaction }) => {
  return (
    <div className="space-y-4 pt-4">
      <h2 className="text-lg font-bold text-blue-100 text-center mb-4">Transaction History</h2>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              transaction={transaction}
              onDelete={onDeleteTransaction}
              showDeleteButton={true}
            />
          ))
        ) : (
          <EmptyState 
            icon="📋"
            title="No transactions yet"
          />
        )}
      </div>
    </div>
  );
};
