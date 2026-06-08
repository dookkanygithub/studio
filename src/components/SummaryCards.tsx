import { Card, CardContent } from "@/components/ui/card";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { FinancialSummary } from "@/types";

interface SummaryCardsProps {
  summary: FinancialSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <Card className="border-none shadow-md overflow-hidden bg-primary text-primary-foreground">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-sm opacity-80 mb-1">الرصيد الحالي</p>
            <h3 className="text-2xl font-bold">{summary.balance.toLocaleString()} ج.م</h3>
          </div>
          <div className="bg-white/10 p-3 rounded-full">
            <Wallet className="h-6 w-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md overflow-hidden bg-white">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">إجمالي الإيرادات</p>
            <h3 className="text-2xl font-bold text-income">{summary.totalIncome.toLocaleString()} ج.م</h3>
          </div>
          <div className="bg-income/10 p-3 rounded-full text-income">
            <TrendingUp className="h-6 w-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md overflow-hidden bg-white">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">إجمالي المصروفات</p>
            <h3 className="text-2xl font-bold text-expense">{summary.totalExpenses.toLocaleString()} ج.م</h3>
          </div>
          <div className="bg-expense/10 p-3 rounded-full text-expense">
            <TrendingDown className="h-6 w-6" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
