"use client";

import { useMemo } from "react";
import { useExpenseStore } from "@/lib/useExpenseStore";
import classNames from "classnames";

export function ExpenseSummary() {
  const expenses = useExpenseStore((state) => state.expenses);

  const { total, monthTotal, categories, lastSevenDays } = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 6);

    const base = {
      total: 0,
      monthTotal: 0,
      categories: new Map<string, number>(),
      lastSevenDays: new Array(7).fill(0) as number[],
    };

    for (const expense of expenses) {
      base.total += expense.amount;

      const date = new Date(expense.date);
      if (!Number.isNaN(date.getTime())) {
        if (date >= startOfMonth) {
          base.monthTotal += expense.amount;
        }

        const dayDiff = Math.floor(
          (new Date(now.toDateString()).getTime() -
            new Date(date.toDateString()).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        if (dayDiff >= 0 && dayDiff < 7) {
          base.lastSevenDays[6 - dayDiff] += expense.amount;
        }
      }

      if (date >= startOfMonth) {
        base.categories.set(
          expense.category,
          (base.categories.get(expense.category) ?? 0) + expense.amount
        );
      }
    }

    return base;
  }, [expenses]);

  const categoryValues = Array.from(categories.values());
  const maxCategoryValue = categoryValues.length
    ? Math.max(...categoryValues)
    : 1;
  const maxDayValue = lastSevenDays.length
    ? Math.max(...lastSevenDays)
    : 1;

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">All Time</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">
          ${total.toFixed(2)}
        </h2>
        <p className="mt-2 text-sm text-white/60">
          Total tracked since you started logging expenses.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">This Month</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">
          ${monthTotal.toFixed(2)}
        </h2>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/60">
          Category breakdown
        </p>
        <div className="mt-3 space-y-3">
          {Array.from(categories.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([category, value]) => (
              <div key={category}>
                <div className="flex justify-between text-xs text-white/50">
                  <span>{category}</span>
                  <span>${value.toFixed(2)}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-white/10">
                  <div
                    className={classNames("h-full rounded-full bg-accent")}
                    style={{ width: `${(value / maxCategoryValue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
          Last 7 days
        </p>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {lastSevenDays.map((value, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="relative flex h-24 w-full items-end rounded-xl bg-white/10">
                <div
                  className="w-full rounded-xl bg-accent"
                  style={{ height: `${(value / maxDayValue) * 100}%` }}
                />
              </div>
              <span className="text-[0.65rem] text-white/50">
                {new Date(Date.now() - (6 - index) * 86400000).toLocaleDateString(
                  undefined,
                  { weekday: "short" }
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
