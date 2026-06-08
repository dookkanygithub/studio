"use client"

import { useEffect, useState } from "react";
import { Transaction } from "@/types";
import { getDailyFinancialInsight } from "@/ai/flows/daily-financial-insight";
import { Sparkles } from "lucide-react";

interface AIInsightPanelProps {
  transactions: Transaction[];
}

export function AIInsightPanel({ transactions }: AIInsightPanelProps) {
  const [insight, setInsight] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchInsight() {
      if (transactions.length === 0) {
        setInsight("ابدأ بإضافة أول عملية للحصول على نصيحة مالية ذكية!");
        return;
      }

      setLoading(true);
      try {
        const result = await getDailyFinancialInsight({
          transactions: transactions.map(t => ({
            type: t.type,
            amount: t.amount,
            category: t.category,
            notes: t.notes,
            date: t.date
          }))
        });
        setInsight(result.tip);
      } catch (e) {
        console.error("AI Flow failed", e);
        setInsight("رائع! أنت تدير ميزانيتك بشكل جيد اليوم.");
      } finally {
        setLoading(false);
      }
    }

    fetchInsight();
  }, [transactions]);

  return (
    <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 mb-8 flex items-start gap-4 animate-slide-in">
      <div className="bg-primary/10 p-2 rounded-lg shrink-0">
        <Sparkles className="h-5 w-5 text-primary" />
      </div>
      <div>
        <h4 className="text-sm font-bold text-primary mb-1">نصيحة "محفظتي" الذكية</h4>
        <p className="text-sm text-foreground/80 leading-relaxed italic">
          {loading ? "جاري تحليل نمط مصروفاتك..." : `"${insight}"`}
        </p>
      </div>
    </div>
  );
}
