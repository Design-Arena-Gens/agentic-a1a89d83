import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseSummary } from "@/components/ExpenseSummary";
import { NewExpenseForm } from "@/components/NewExpenseForm";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-14">
      <header className="space-y-3 text-center">
        <p className="mx-auto inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
          Personal finance snapshot
        </p>
        <h1 className="text-4xl font-semibold md:text-5xl">Expense Pulse</h1>
        <p className="mx-auto max-w-2xl text-base text-white/60">
          Track daily spending, monitor categories, and understand your habits in a
          single, minimal dashboard that syncs locally to your browser.
        </p>
      </header>

      <NewExpenseForm />
      <ExpenseSummary />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent activity</h2>
        </div>
        <ExpenseList />
      </section>
    </main>
  );
}
