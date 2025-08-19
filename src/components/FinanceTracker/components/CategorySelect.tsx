import React from 'react';

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
  transactionType: 'income' | 'expense';
  className?: string;
}

const expenseCategories = [
  'Food & Dining',
  'Transportation',
  'Entertainment',
  'Bills & Utilities',
  'Shopping',
  'Healthcare',
  'Education',
  'Travel',
  'Other'
];

const incomeCategories = [
  'Salary',
  'Freelance',
  'Investment',
  'Business',
  'Gift',
  'Other'
];

export const CategorySelect: React.FC<CategorySelectProps> = ({
  value,
  onChange,
  transactionType,
  className = ''
}) => {
  const categories = transactionType === 'expense' ? expenseCategories : incomeCategories;

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all ${className}`}
    >
      <option value="">Select Category</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
};
