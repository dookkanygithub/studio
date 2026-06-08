"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, MinusCircle } from "lucide-react";
import { Transaction, ExpenseCategory } from "@/types";

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
}

const CATEGORIES: ExpenseCategory[] = ['أكل', 'كهرباء', 'غاز', 'مياه', 'إنترنت', 'مواصلات', 'علاج', 'تعليم', 'أخرى'];

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [incomeAmount, setIncomeAmount] = useState("");
  const [incomeNotes, setIncomeNotes] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseNotes, setExpenseNotes] = useState("");
  const [expenseCategory, setExpenseCategory] = useState<ExpenseCategory>("أخرى");

  const handleAddIncome = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incomeAmount) return;
    
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type: 'income',
      amount: parseFloat(incomeAmount),
      notes: incomeNotes,
      date: new Date().toISOString(),
    };
    
    onAdd(newTransaction);
    setIncomeAmount("");
    setIncomeNotes("");
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseAmount) return;
    
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type: 'expense',
      amount: parseFloat(expenseAmount),
      category: expenseCategory,
      notes: expenseNotes,
      date: new Date().toISOString(),
    };
    
    onAdd(newTransaction);
    setExpenseAmount("");
    setExpenseNotes("");
    setExpenseCategory("أخرى");
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
      <Tabs defaultValue="expense" className="w-full">
        <TabsList className="w-full grid grid-cols-2 h-14 bg-muted/50">
          <TabsTrigger value="expense" className="text-base data-[state=active]:bg-expense data-[state=active]:text-white">إضافة مصروف</TabsTrigger>
          <TabsTrigger value="income" className="text-base data-[state=active]:bg-income data-[state=active]:text-white">إضافة إيراد</TabsTrigger>
        </TabsList>
        
        <TabsContent value="income" className="p-6">
          <form onSubmit={handleAddIncome} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="income-amount">المبلغ</Label>
              <Input 
                id="income-amount"
                type="number" 
                placeholder="0.00" 
                value={incomeAmount}
                onChange={(e) => setIncomeAmount(e.target.value)}
                required
                className="text-lg py-6"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="income-notes">ملاحظات</Label>
              <Input 
                id="income-notes"
                placeholder="مصدر الإيراد (اختياري)" 
                value={incomeNotes}
                onChange={(e) => setIncomeNotes(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full h-12 text-lg bg-income hover:bg-income/90">
              <PlusCircle className="ml-2 h-5 w-5" />
              إضافة إيراد
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="expense" className="p-6">
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="expense-amount">المبلغ</Label>
              <Input 
                id="expense-amount"
                type="number" 
                placeholder="0.00" 
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                required
                className="text-lg py-6"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expense-category">الفئة</Label>
              <Select value={expenseCategory} onValueChange={(val) => setExpenseCategory(val as ExpenseCategory)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="اختر الفئة" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expense-notes">ملاحظات</Label>
              <Input 
                id="expense-notes"
                placeholder="تفاصيل المصروف (اختياري)" 
                value={expenseNotes}
                onChange={(e) => setExpenseNotes(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full h-12 text-lg bg-expense hover:bg-expense/90">
              <MinusCircle className="ml-2 h-5 w-5" />
              إضافة مصروف
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
