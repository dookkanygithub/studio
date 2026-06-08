"use client"

import { Transaction } from "@/types";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingCart, Lightbulb, Flame, Droplets, Globe, Bus, HeartPulse, GraduationCap, Package, PlusCircle, MinusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TransactionHistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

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

export function TransactionHistory({ transactions, onDelete }: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border-dashed border-2 border-border">
        <p className="text-muted-foreground">لا توجد عمليات مسجلة حالياً</p>
      </div>
    );
  }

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

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => onDelete(transaction.id)}
              className="text-muted-foreground hover:text-expense hover:bg-expense/10 rounded-full shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
