export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(Math.abs(amount));
};

export const calculateTotals = (transactions: Array<{type: 'income' | 'expense', amount: number}>) => {
  const totalBalance = transactions.reduce(
    (sum, t) => sum + (t.type === 'income' ? t.amount : -Math.abs(t.amount)), 
    0
  );
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return { totalBalance, totalIncome, totalExpenses };
};

export const generateTransactionId = (): string => Date.now().toString();

export const getCurrentDate = (): string => new Date().toISOString().split('T')[0];
