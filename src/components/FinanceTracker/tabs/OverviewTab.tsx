import React from 'react';
import { Transaction } from '../types';
import { calculateTotals } from '../utils';
import { BalanceCard } from '../components/BalanceCard';
import { TransactionCard } from '../components/TransactionCard';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency } from '../utils';
interface OverviewTabProps {
  transactions: Transaction[];
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ transactions }) => {
  const { totalBalance, totalIncome, totalExpenses } = calculateTotals(transactions);

  return (
    <div className="space-y-4 pt-4">
    
       <div className="mb-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
          <h1 className="text-2xl font-semibold text-white mb-2">Expenses</h1>
          <div className="text-3xl font-light text-white">{formatCurrency(Math.abs(totalBalance))}</div>
          <div className="text-sm text-white/70">Total spent</div>
        </div>
      
      <div className="grid grid-cols-2 gap-3">
        <BalanceCard 
          title="Income"
          amount={totalIncome}
          type="income"
        />
        <BalanceCard 
          title="Expenses"
          amount={totalExpenses}
          type="expense"
        />
      </div>
      
      <div>
        <h3 className="text-sm font-normal text-white mb-2">Recent Transactions</h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {transactions.length > 0 ? (
            transactions.slice(0, 5).map((transaction) => (
              <TransactionCard 
                key={transaction.id} 
                transaction={transaction} 
              />
            ))
          ) : (
            <EmptyState 
              icon="💰"
              title="No transactions yet"
              subtitle="Add your first transaction to get started"
            />
          )}
        </div>
      </div>
    </div>
  );
};
