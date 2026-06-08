"use client"

import { useState, useEffect } from "react";
import { SummaryCards } from "@/components/SummaryCards";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionHistory } from "@/components/TransactionHistory";
import { AIInsightPanel } from "@/components/AIInsightPanel";
import { Transaction, FinancialSummary } from "@/types";
import { getTransactions, saveTransaction, deleteTransaction, updateTransactionInStorage, calculateFinancialSummary } from "@/lib/storage";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<FinancialSummary>({
    balance: 0,
    totalIncome: 0,
    totalExpenses: 0
  });

  // Hydration handling for LocalStorage
  useEffect(() => {
    const data = getTransactions();
    setTransactions(data);
    setSummary(calculateFinancialSummary(data));
  }, []);

  const handleAdd = (newTransaction: Transaction) => {
    saveTransaction(newTransaction);
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    setSummary(calculateFinancialSummary(updated));
  };

  const handleUpdate = (updatedTransaction: Transaction) => {
    updateTransactionInStorage(updatedTransaction);
    const updated = transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t);
    setTransactions(updated);
    setSummary(calculateFinancialSummary(updated));
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    setSummary(calculateFinancialSummary(updated));
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 md:py-12 min-h-screen">
      <header className="mb-10 text-center">
        <div className="inline-block p-2 bg-primary text-white rounded-2xl mb-3 shadow-lg transform -rotate-2">
          <h1 className="text-3xl font-bold tracking-tight px-4">محفظتي</h1>
        </div>
        <p className="text-muted-foreground text-lg">بساطة في إدارة ميزانية المنزل</p>
      </header>

      <SummaryCards summary={summary} />
      
      <AIInsightPanel transactions={transactions} />

      <div className="grid grid-cols-1 gap-8">
        <section>
          <TransactionForm onAdd={handleAdd} />
        </section>

        <section>
          <TransactionHistory 
            transactions={transactions} 
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        </section>
      </div>

      <footer className="mt-20 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} محفظتي - تطبيق إدارة المصروفات</p>
      </footer>
    </main>
  );
}
