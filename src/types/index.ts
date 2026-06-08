export type TransactionType = 'income' | 'expense';

export type ExpenseCategory = 
  | 'أكل' 
  | 'كهرباء' 
  | 'غاز' 
  | 'مياه' 
  | 'إنترنت' 
  | 'مواصلات' 
  | 'علاج' 
  | 'تعليم' 
  | 'أخرى';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category?: ExpenseCategory;
  notes?: string;
  date: string;
}

export interface FinancialSummary {
  balance: number;
  totalIncome: number;
  totalExpenses: number;
}
