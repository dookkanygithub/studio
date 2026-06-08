"use client"

import { useState } from "react";
import { Transaction, ExpenseCategory } from "@/types";
import { Button } from "@/components/ui/button";
import { 
  Trash2, 
  Pencil,
  ShoppingCart, 
  Lightbulb, 
  Flame, 
  Droplets, 
  Globe, 
  Bus, 
  HeartPulse, 
  GraduationCap, 
  Package, 
  PlusCircle, 
  MinusCircle 
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TransactionHistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onUpdate: (transaction: Transaction) => void;
}

const CATEGORIES: ExpenseCategory[] = ['أكل', 'كهرباء', 'غاز', 'مياه', 'إنترنت', 'مواصلات', 'علاج', 'تعليم', 'أخرى'];

const CategoryIcon = ({ category, className }: { category?: string, className?: string }) => {
  switch (category) {
    case 'أكل': return <ShoppingCart className={className} />;
    case 'كهرباء': return <Lightbulb className={className} />;
    case 'غاز': return <Flame className={className} />;
    case 'مياه': return <Droplets className={className} />;
    case 'إنترنت': return <Globe className={className} />;
    case 'مواصلات': return <Bus className={className} />;
    case 'علاج': return <HeartPulse className={className} />;
    case 'تعليم': return <GraduationCap className={className} />;
    default: return <Package className={className} />;
  }
};

export function TransactionHistory({ transactions, onDelete, onUpdate }: TransactionHistoryProps) {
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [editAmount, setEditAmount] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editCategory, setEditCategory] = useState<ExpenseCategory>("أخرى");

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border-dashed border-2 border-border">
        <p className="text-muted-foreground">لا توجد عمليات مسجلة حالياً</p>
      </div>
    );
  }

  const handleEditClick = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setEditAmount(transaction.amount.toString());
    setEditNotes(transaction.notes || "");
    if (transaction.type === 'expense') {
      setEditCategory(transaction.category || "أخرى");
    }
  };

  const handleSaveEdit = () => {
    if (!editingTransaction || !editAmount) return;

    const updated: Transaction = {
      ...editingTransaction,
      amount: parseFloat(editAmount),
      notes: editNotes,
      category: editingTransaction.type === 'expense' ? editCategory : undefined,
    };

    onUpdate(updated);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold px-1 mb-4">سجل العمليات</h2>
      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div 
            key={transaction.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-border flex items-center justify-between animate-scale-up group"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-3 rounded-full shrink-0",
                transaction.type === 'income' ? "bg-income/10 text-income" : "bg-expense/10 text-expense"
              )}>
                {transaction.type === 'income' ? <PlusCircle className="h-6 w-6" /> : <CategoryIcon category={transaction.category} className="h-6 w-6" />}
              </div>
              
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className={cn(
                    "font-bold text-lg",
                    transaction.type === 'income' ? "text-income" : "text-expense"
                  )}>
                    {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString()} ج.م
                  </span>
                  {transaction.category && (
                    <span className="text-xs font-medium px-2 py-0.5 bg-muted rounded-full text-muted-foreground shrink-0">
                      {transaction.category}
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 text-sm text-muted-foreground mt-0.5">
                  <span className="truncate max-w-[200px]">{transaction.notes || (transaction.type === 'income' ? 'إيراد جديد' : 'مصروف جديد')}</span>
                  <span className="hidden sm:inline opacity-30">•</span>
                  <span className="text-xs opacity-80 shrink-0">
                    {new Date(transaction.date).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })} - 
                    {new Date(transaction.date).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => handleEditClick(transaction)}
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full shrink-0"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => onDelete(transaction.id)}
                className="text-muted-foreground hover:text-expense hover:bg-expense/10 rounded-full shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!editingTransaction} onOpenChange={(open) => !open && setEditingTransaction(null)}>
        <DialogContent className="sm:max-w-[425px]" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right font-bold text-xl">تعديل العملية</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-amount" className="text-right">المبلغ</Label>
              <Input
                id="edit-amount"
                type="number"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                className="text-right h-12 text-lg"
              />
            </div>
            {editingTransaction?.type === 'expense' && (
              <div className="grid gap-2">
                <Label htmlFor="edit-category" className="text-right">الفئة</Label>
                <Select value={editCategory} onValueChange={(val) => setEditCategory(val as ExpenseCategory)}>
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
            )}
            <div className="grid gap-2">
              <Label htmlFor="edit-notes" className="text-right">ملاحظات</Label>
              <Input
                id="edit-notes"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="text-right"
              />
            </div>
          </div>
          <DialogFooter className="sm:justify-start gap-2">
            <Button onClick={handleSaveEdit} className="w-full h-12 text-lg bg-primary">
              حفظ التعديلات
            </Button>
            <Button variant="outline" onClick={() => setEditingTransaction(null)} className="w-full h-12 text-lg">
              إلغاء
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
