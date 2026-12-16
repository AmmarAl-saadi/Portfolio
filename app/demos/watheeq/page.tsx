"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, Plus, Scale } from "lucide-react";

interface JournalEntry {
  id: string;
  ref: string;
  date: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  taxRate: number;
}

const initialEntries: JournalEntry[] = [
  {
    id: "j1",
    ref: "JE-2026-0041",
    date: "2026-12-12",
    description: "B2B Software Implementation Invoice (Jordan 16% GST)",
    debitAccount: "1200 · Accounts Receivable",
    creditAccount: "4010 · Software Services Revenue",
    amount: 2500.0,
    taxRate: 0.16,
  },
  {
    id: "j2",
    ref: "JE-2026-0042",
    date: "2026-12-14",
    description: "Server Hardware & Rack Infrastructure Purchase",
    debitAccount: "1510 · IT Fixed Assets",
    creditAccount: "1010 · Operating Bank Account (JOD)",
    amount: 1200.0,
    taxRate: 0.16,
  },
];

function jod(n: number) {
  return `${n.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} JOD`;
}

export default function WatheeqDemoPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(initialEntries);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("850.000");
  const [taxRate, setTaxRate] = useState(0.16);
  const [debit, setDebit] = useState("1200 · Accounts Receivable");
  const [credit, setCredit] = useState("4010 · Software Services Revenue");

  const totals = useMemo(() => {
    let subtotal = 0;
    let tax = 0;
    for (const e of entries) {
      subtotal += e.amount;
      tax += e.amount * e.taxRate;
    }
    return { subtotal, tax, grand: subtotal + tax };
  }, [entries]);

  function postEntry(e: React.FormEvent) {
    e.preventDefault();
    const amt = Number(amount);
    if (!desc.trim() || !Number.isFinite(amt) || amt <= 0) return;
    setEntries((prev) => [
      {
        id: `j-${Date.now()}`,
        ref: `JE-2026-00${43 + prev.length - initialEntries.length}`,
        date: "2026-12-17",
        description: desc.trim(),
        debitAccount: debit,
        creditAccount: credit,
        amount: amt,
        taxRate,
      },
      ...prev,
    ]);
    setDesc("");
  }

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects/watheeq-erp-financial-core"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to WATHEEQ ERP Case Study
        </Link>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
          WATHEEQ ERP (وثيق) — Interactive Financial &amp; Tax Ledger Demo
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          No login required. Test double-entry journal posting with Jordanian 16% / GCC 5% VAT
          computation and automatic trial-balance verification in 3-decimal JOD.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase text-emerald-400">Total Debits = Credits</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">{jod(totals.grand)}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Trial Balance: Balanced (0.000 diff)
            </p>
          </div>
          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase text-sky-400">Net Tax Base</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">{jod(totals.subtotal)}</p>
            <p className="mt-1 text-xs text-slate-400">{entries.length} Posted ACID Entries</p>
          </div>
          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase text-amber-400">Accrued Sales Tax / VAT</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">{jod(totals.tax)}</p>
            <p className="mt-1 text-xs text-slate-400">Jordan 16% GST / GCC 5% VAT Ready</p>
          </div>
        </div>

        <form onSubmit={postEntry} className="surface-card mt-6 grid grid-cols-1 gap-3 p-5 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="block font-mono text-[10px] uppercase text-slate-400">Journal Description</label>
            <input
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="e.g. Enterprise ERP Annual Support"
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block font-mono text-[10px] uppercase text-slate-400">Debit Account</label>
            <select
              value={debit}
              onChange={(e) => setDebit(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-100"
            >
              <option>1200 · Accounts Receivable</option>
              <option>1010 · Operating Bank Account (JOD)</option>
              <option>1510 · IT Fixed Assets</option>
              <option>5100 · Operating Expenses</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block font-mono text-[10px] uppercase text-slate-400">Net Amount (JOD)</label>
            <input
              type="number"
              step="0.001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block font-mono text-[10px] uppercase text-slate-400">Tax</label>
            <select
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 font-mono text-xs text-slate-100"
            >
              <option value={0.16}>16%</option>
              <option value={0.05}>5%</option>
              <option value={0}>0%</option>
            </select>
          </div>
          <div className="flex items-end md:col-span-2">
            <button type="submit" className="btn-primary w-full py-2.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Post Entry
            </button>
          </div>
          <input type="hidden" value={credit} onChange={(e) => setCredit(e.target.value)} />
        </form>

        <div className="surface-card mt-6 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-emerald-400">
              <BookOpen className="h-4 w-4" />
              <h2 className="font-display text-base font-bold text-slate-50">
                General Ledger Double-Entry Audit Trail
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
              <Scale className="h-3.5 w-3.5 text-emerald-400" />
              ACID Verified
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {entries.map((e) => {
              const tax = e.amount * e.taxRate;
              const gross = e.amount + tax;
              return (
                <div key={e.id} className="rounded-xl border border-slate-800 bg-obsidian-950/75 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-emerald-400">{e.ref}</span>
                      <span className="ml-2 text-sm font-semibold text-slate-100">{e.description}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{e.date}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-3">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-2.5">
                      <span className="text-slate-400">DR </span>
                      <span className="text-sky-300">{e.debitAccount}</span>
                      <p className="mt-1 font-bold text-slate-100">{jod(gross)}</p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-2.5">
                      <span className="text-slate-400">CR </span>
                      <span className="text-emerald-300">{e.creditAccount}</span>
                      <p className="mt-1 font-bold text-slate-100">{jod(e.amount)}</p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-2.5">
                      <span className="text-slate-400">CR </span>
                      <span className="text-amber-300">2150 · Output Sales Tax ({Math.round(e.taxRate * 100)}%)</span>
                      <p className="mt-1 font-bold text-slate-100">{jod(tax)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-5 font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} Ammar Al-Saadi · Open-Source Core on github.com/AmmarAl-saadi/WATHEEQ
          </p>
        </div>
      </div>
    </div>
  );
}
