import React, { useState, useEffect } from 'react';
import { Transaction, NewTransaction, TabType } from './types';
import { generateTransactionId, getCurrentDate } from './utils';
import { loadTransactions, saveTransactions } from './services/storage';
import { OverviewTab } from './tabs/OverviewTab';
import { AddTransactionTab } from './tabs/AddTransactionTab';
import { HistoryTab } from './tabs/HistoryTab';
import { BottomNavigation } from './components/BottomNavigation';
import { ChatTab } from './tabs/ChatTab';

export const FinanceTracker: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [newTransaction, setNewTransaction] = useState<NewTransaction>({
    amount: '',
    description: '',
    category: '',
    type: 'expense'
  });
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Load transactions on component mount
  useEffect(() => {
    const savedTransactions = loadTransactions();
    setTransactions(savedTransactions);
  }, []);

  // Save transactions whenever they change
  useEffect(() => {
    if (transactions.length > 0) {
      saveTransactions(transactions);
    }
  }, [transactions]);

  const handleAddTransaction = () => {
    if (!newTransaction.amount || !newTransaction.description || !newTransaction.category) return;
    
    const transaction: Transaction = {
      id: generateTransactionId(),
      amount: parseFloat(newTransaction.amount),
      description: newTransaction.description,
      category: newTransaction.category,
      type: newTransaction.type,
      date: getCurrentDate()
    };
    
    setTransactions([transaction, ...transactions]);
    setNewTransaction({ amount: '', description: '', category: '', type: 'expense' });
    setActiveTab('overview');
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab transactions={transactions} />;
      case 'add':
        return (
          <AddTransactionTab
            newTransaction={newTransaction}
            onTransactionChange={setNewTransaction}
            onAddTransaction={handleAddTransaction}
          />
        );
      case 'history':
        return (
          <HistoryTab
            transactions={transactions}
            onDeleteTransaction={handleDeleteTransaction}
          />
        );
      case 'chat':
        return (
          <ChatTab/>
        )
      default:
        return <OverviewTab transactions={transactions} />;
    }
  };

  return (
    <div className="h-full   bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col rounded-xl overflow-hidden ">
      <div className="flex-1 p-4">
        {renderActiveTab()}
        
      </div>
       <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
     
    </div>
  );
};
