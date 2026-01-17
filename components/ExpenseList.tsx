"use client";

import { useMemo } from "react";
import { useExpenseStore } from "@/lib/useExpenseStore";

export function ExpenseList() {
  const expenses = useExpenseStore((state) => state.expenses);
  const removeExpense = useExpenseStore((state) => state.removeExpense);

  const byDate = useMemo(
    () =>
      [...expenses].sort(
        (left, right) =>
          new Date(right.date).getTime() - new Date(left.date).getTime()
      ),
    [expenses]
  );

  if (!byDate.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-10 text-center text-sm text-white/60">
        No expenses yet. Add your first one above.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/5">
      <table className="min-w-full text-sm">
        <thead className="bg-white/5 text-white/60 uppercase tracking-wide text-xs">
          <tr>
            <th className="px-5 py-4 text-left">Item</th>
            <th className="px-5 py-4 text-right">Amount</th>
            <th className="px-5 py-4 text-left">Category</th>
            <th className="px-5 py-4 text-left">Date</th>
            <th className="px-5 py-4" />
          </tr>
        </thead>
        <tbody>
          {byDate.map((expense) => (
            <tr
              key={expense.id}
              className="border-t border-white/5 text-white/80 transition hover:bg-white/5"
            >
              <td className="px-5 py-4 text-base font-medium text-white">
                {expense.label}
              </td>
              <td className="px-5 py-4 text-right font-semibold text-accent">
                ${expense.amount.toFixed(2)}
              </td>
              <td className="px-5 py-4">{expense.category}</td>
              <td className="px-5 py-4">
                {new Date(expense.date).toLocaleDateString()}
              </td>
              <td className="px-5 py-4 text-right">
                <button
                  onClick={() => removeExpense(expense.id)}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-wider text-white/70 transition hover:border-red-400/50 hover:text-red-300"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
