"use client";

import { useState } from "react";
import { useExpenseStore, ExpenseCategory } from "@/lib/useExpenseStore";
import { nanoid } from "nanoid";

const categories: ExpenseCategory[] = [
  "Housing",
  "Transport",
  "Food",
  "Health",
  "Leisure",
  "Utilities",
  "Other",
];

export function NewExpenseForm() {
  const addExpense = useExpenseStore((state) => state.addExpense);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Food");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const isValid = label && Number(amount) > 0;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;

    addExpense({
      id: nanoid(),
      label,
      amount: Number(amount),
      category,
      date: new Date(date).toISOString(),
    });

    setLabel("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-subtle/70 border border-white/5 rounded-2xl p-6 grid gap-4 md:grid-cols-12"
    >
      <label className="md:col-span-5">
        <span className="block text-sm text-white/70">Description</span>
        <input
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-white/40"
          placeholder="Coffee, rent, utilities..."
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          required
        />
      </label>
      <label className="md:col-span-2">
        <span className="block text-sm text-white/70">Amount</span>
        <input
          type="number"
          step="0.01"
          min="0"
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />
      </label>
      <label className="md:col-span-3">
        <span className="block text-sm text-white/70">Category</span>
        <select
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm"
          value={category}
          onChange={(event) => setCategory(event.target.value as ExpenseCategory)}
        >
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="md:col-span-2">
        <span className="block text-sm text-white/70">Date</span>
        <input
          type="date"
          className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </label>
      <div className="md:col-span-12 flex justify-end">
        <button
          type="submit"
          disabled={!isValid}
          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-base shadow-lg shadow-accent/30 transition-all disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/50"
        >
          Add Expense
        </button>
      </div>
    </form>
  );
}
