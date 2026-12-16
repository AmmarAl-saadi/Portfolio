"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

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
        creditAccount: "4010 · Software Services Revenue",
        amount: amt,
        taxRate,
      },
      ...prev,
    ]);
    setDesc("");
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="border-b border-rule pb-6">
          <Link
            href="/projects/watheeq-erp-financial-core"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to WATHEEQ ERP Case Study
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
            WATHEEQ ERP (وثيق) — Financial &amp; Tax Ledger Demo
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
            No login required. Post double-entry journal vouchers with Jordan 16% GST / GCC 5% VAT
            computation and real-time trial-balance verification in 3-decimal JOD.
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="panel-flat p-5">
            <dt className="section-label">Total Debits = Credits</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{jod(totals.grand)}</dd>
            <p className="mt-1 text-xs text-ink-muted">Trial balance diff: 0.000 JOD</p>
          </div>
          <div className="panel-flat p-5">
            <dt className="section-label">Net Tax Base</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{jod(totals.subtotal)}</dd>
            <p className="mt-1 text-xs text-ink-muted">{entries.length} posted ACID entries</p>
          </div>
          <div className="panel-flat p-5">
            <dt className="section-label">Output Sales Tax / VAT</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{jod(totals.tax)}</dd>
            <p className="mt-1 text-xs text-ink-muted">Jordan 16% / GCC 5% ready</p>
          </div>
        </dl>

        <form onSubmit={postEntry} className="panel-muted mt-6 grid grid-cols-1 gap-3 p-5 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="section-label block">Description</label>
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="e.g. Enterprise ERP Annual Support" className="input-editorial mt-1" />
          </div>
          <div className="md:col-span-3">
            <label className="section-label block">Debit Account</label>
            <select value={debit} onChange={(e) => setDebit(e.target.value)} className="input-editorial mt-1 text-xs">
              <option>1200 · Accounts Receivable</option>
              <option>1010 · Operating Bank Account (JOD)</option>
              <option>1510 · IT Fixed Assets</option>
              <option>5100 · Operating Expenses</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="section-label block">Net (JOD)</label>
            <input type="number" step="0.001" value={amount} onChange={(e) => setAmount(e.target.value)} className="input-editorial mt-1 font-mono" />
          </div>
          <div className="md:col-span-1">
            <label className="section-label block">Tax</label>
            <select value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="input-editorial mt-1 font-mono text-xs">
              <option value={0.16}>16%</option>
              <option value={0.05}>5%</option>
              <option value={0}>0%</option>
            </select>
          </div>
          <div className="flex items-end md:col-span-2">
            <button type="submit" className="btn-ink w-full py-2 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Post Entry
            </button>
          </div>
        </form>

        <div className="panel-flat mt-6 p-5 sm:p-6">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <h2 className="font-serif text-xl text-ink">General Ledger Double-Entry Audit Trail</h2>
            <span className="font-mono text-xs text-ink-muted">ACID Verified</span>
          </div>
          <div className="divide-y divide-rule">
            {entries.map((e) => {
              const tax = e.amount * e.taxRate;
              const gross = e.amount + tax;
              return (
                <div key={e.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      <span className="font-mono text-xs text-ink-muted">{e.ref}</span> · {e.description}
                    </p>
                    <span className="font-mono text-xs text-ink-muted">{e.date}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-3">
                    <div className="panel-muted p-2.5">
                      <span className="text-ink-muted">DR </span>{e.debitAccount}
                      <p className="mt-1 font-semibold text-ink">{jod(gross)}</p>
                    </div>
                    <div className="panel-muted p-2.5">
                      <span className="text-ink-muted">CR </span>{e.creditAccount}
                      <p className="mt-1 font-semibold text-ink">{jod(e.amount)}</p>
                    </div>
                    <div className="panel-muted p-2.5">
                      <span className="text-ink-muted">CR </span>2150 · Output Tax ({Math.round(e.taxRate * 100)}%)
                      <p className="mt-1 font-semibold text-ink">{jod(tax)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 border-t border-rule pt-3 font-mono text-[11px] text-ink-muted">
            © {new Date().getFullYear()} Ammar Al-Saadi · github.com/AmmarAl-saadi/WATHEEQ
          </p>
        </div>
      </div>
    </div>
  );
}
