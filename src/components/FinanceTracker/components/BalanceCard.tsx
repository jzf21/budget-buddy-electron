import React from 'react';
import { formatCurrency } from '../utils';

interface BalanceCardProps {
  title: string;
  amount: number;
  type: 'balance' | 'income' | 'expense';
  className?: string;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ title, amount, type, className = '' }) => {
  const getTextColor = () => {
    switch (type) {
      case 'balance':
        return amount >= 0 ? 'text-green-400' : 'text-red-400';
      case 'income':
        return 'text-green-400';
      case 'expense':
        return 'text-red-400';
      default:
        return 'text-blue-100';
    }
  };

  const getAmountSize = () => {
    return type === 'balance' ? 'text-3xl' : 'text-lg';
  };

  return (
    <div className={`p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-lg ${className}`}>
      <div className={`${type === 'balance' ? 'text-blue-100' : getTextColor()} text-sm font-medium`}>
        {title}
      </div>
      <div className={`${getAmountSize()} font-bold ${type === 'balance' ? getTextColor() : 'text-blue-100'}`}>
        {formatCurrency(amount)}
      </div> 
    </div>
  );
};
