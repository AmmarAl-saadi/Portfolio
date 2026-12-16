"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Package,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
  Wallet,
} from "lucide-react";

interface Piece {
  id: string;
  sku: string;
  item: string;
  supplier: string;
  purchaseDate: string;
  purchasePrice: number;
  sale?: {
    customer: string;
    saleDate: string;
    salePrice: number;
    status: "done" | "pending";
  };
}

interface LedgerRow {
  id: string;
  date: string;
  title: string;
  type: "expense" | "income";
  amount: number;
}

const initialPieces: Piece[] = [
  {
    id: "p1",
    sku: "SF-1001",
    item: "ThinkPad X1 Carbon Gen 11",
    supplier: "Al-Noor Wholesale",
    purchaseDate: "2026-11-04",
    purchasePrice: 680.0,
    sale: {
      customer: "Tariq Trading",
      saleDate: "2026-11-09",
      salePrice: 825.5,
      status: "done",
    },
  },
  {
    id: "p2",
    sku: "SF-1002",
    item: "Ubiquiti UniFi 24-Port PoE Switch",
    supplier: "Levant Supply Co.",
    purchaseDate: "2026-11-12",
    purchasePrice: 245.25,
    sale: {
      customer: "Horizon Offices",
      saleDate: "2026-11-15",
      salePrice: 315.0,
      status: "done",
    },
  },
  {
    id: "p3",
    sku: "SF-1003",
    item: "Dell UltraSharp 27 4K Monitor",
    supplier: "Al-Noor Wholesale",
    purchaseDate: "2026-11-20",
    purchasePrice: 340.0,
    sale: {
      customer: "Studio Nine",
      saleDate: "2026-12-01",
      salePrice: 410.0,
      status: "pending",
    },
  },
  {
    id: "p4",
    sku: "SF-1004",
    item: "Synology 4-Bay NAS Enclosure",
    supplier: "Gulf Hardware Ltd.",
    purchaseDate: "2026-12-05",
    purchasePrice: 420.5,
  },
];

const initialLedger: LedgerRow[] = [
  { id: "l1", date: "2026-11-18", title: "Courier & Delivery Logistics", type: "expense", amount: 32.5 },
  { id: "l2", date: "2026-11-25", title: "Packaging & Warehouse Utilities", type: "expense", amount: 48.0 },
  { id: "l3", date: "2026-12-02", title: "Installation Setup Fee", type: "income", amount: 45.0 },
];

function formatJOD(val: number): string {
  return `${val.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} JOD`;
}

export default function SafiDemoPage() {
  const [pieces, setPieces] = useState<Piece[]>(initialPieces);
  const [ledger, setLedger] = useState<LedgerRow[]>(initialLedger);
  const [newItem, setNewItem] = useState("");
  const [newSupplier, setNewSupplier] = useState("Amman Wholesale");
  const [newCost, setNewCost] = useState("150.000");

  // Quick sale modal state
  const [sellingId, setSellingId] = useState<string | null>(null);
  const [saleCustomer, setSaleCustomer] = useState("Walk-in Client");
  const [salePrice, setSalePrice] = useState("210.000");
  const [saleDate, setSaleDate] = useState("2026-12-16");
  const [saleStatus, setSaleStatus] = useState<"done" | "pending">("done");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const metrics = useMemo(() => {
    let grossProfit = 0;
    let pendingProfit = 0;
    let inStockCount = 0;
    let inStockValue = 0;

    for (const p of pieces) {
      if (!p.sale) {
        inStockCount++;
        inStockValue += p.purchasePrice;
      } else {
        const margin = p.sale.salePrice - p.purchasePrice;
        if (p.sale.status === "done") grossProfit += margin;
        else pendingProfit += margin;
      }
    }

    const totalExpenses = ledger
      .filter((l) => l.type === "expense")
      .reduce((acc, r) => acc + r.amount, 0);
    const otherIncome = ledger
      .filter((l) => l.type === "income")
      .reduce((acc, r) => acc + r.amount, 0);
    const netProfit = grossProfit + otherIncome - totalExpenses;

    return { grossProfit, pendingProfit, inStockCount, inStockValue, totalExpenses, otherIncome, netProfit };
  }, [pieces, ledger]);

  function addPurchase(e: React.FormEvent) {
    e.preventDefault();
    const cost = Number(newCost);
    if (!newItem.trim() || !Number.isFinite(cost) || cost <= 0) return;
    const nextNum = 1001 + pieces.length;
    setPieces((prev) => [
      {
        id: `p-${Date.now()}`,
        sku: `SF-${nextNum}`,
        item: newItem.trim(),
        supplier: newSupplier.trim() || "Supplier",
        purchaseDate: "2026-12-10",
        purchasePrice: cost,
      },
      ...prev,
    ]);
    setNewItem("");
  }

  function recordSale(piece: Piece) {
    const sp = Number(salePrice);
    if (!Number.isFinite(sp) || sp <= 0) return;
    if (saleDate < piece.purchaseDate) {
      setErrorMsg(`Chronological Guard: Sale date (${saleDate}) cannot precede purchase date (${piece.purchaseDate}).`);
      return;
    }
    setErrorMsg(null);
    setPieces((prev) =>
      prev.map((p) =>
        p.id === piece.id
          ? {
              ...p,
              sale: {
                customer: saleCustomer.trim() || "Client",
                saleDate,
                salePrice: sp,
                status: saleStatus,
              },
            }
          : p
      )
    );
    setSellingId(null);
  }

  function toggleSaleStatus(id: string) {
    setPieces((prev) =>
      prev.map((p) =>
        p.id === id && p.sale
          ? { ...p, sale: { ...p.sale, status: p.sale.status === "done" ? "pending" : "done" } }
          : p
      )
    );
  }

  function reverseSale(id: string) {
    setPieces((prev) => prev.map((p) => (p.id === id ? { ...p, sale: undefined } : p)));
  }

  function deletePurchase(piece: Piece) {
    if (piece.sale) {
      setErrorMsg("Referential Integrity Guard: Cannot delete a purchase with an active sale. Reverse the sale first.");
      return;
    }
    setErrorMsg(null);
    setPieces((prev) => prev.filter((p) => p.id !== piece.id));
  }

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/safi-merchant-profit-treasury"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Safi Case Study
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              Safi (صافي) — Interactive Profit &amp; Inventory Demo
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              No login required. Test Safi&apos;s real accounting engine: 3-decimal JOD precision,
              settled-only P&amp;L, loss safeguards, chronological date checks, and 1:1 stock returns.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPieces(initialPieces);
              setLedger(initialLedger);
              setErrorMsg(null);
              setSellingId(null);
            }}
            className="btn-secondary py-2 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Sample Data
          </button>
        </div>

        {errorMsg && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-500/45 bg-amber-500/10 p-4 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Executive KPI Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface-card border-emerald-500/35 p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              Net Profit (Settled Only)
            </p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">
              {formatJOD(metrics.netProfit)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Gross {formatJOD(metrics.grossProfit)} + Inc − Exp
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
              Gross Profit (Done Sales)
            </p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">
              {formatJOD(metrics.grossProfit)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Pending Excluded: {formatJOD(metrics.pendingProfit)}
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
              Operating Expenses
            </p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">
              {formatJOD(metrics.totalExpenses)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Other Income: +{formatJOD(metrics.otherIncome)}
            </p>
          </div>

          <div className="surface-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-400">
              In-Stock Inventory
            </p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-50">
              {metrics.inStockCount} Pieces
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Cost Basis: {formatJOD(metrics.inStockValue)}
            </p>
          </div>
        </div>

        {/* Add Purchase Bar */}
        <form
          onSubmit={addPurchase}
          className="surface-card mt-6 grid grid-cols-1 gap-3 p-5 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <label className="block font-mono text-[10px] uppercase text-slate-400">
              New Inventory Piece Name
            </label>
            <input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="e.g. HP EliteBook 840 G10"
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block font-mono text-[10px] uppercase text-slate-400">Supplier</label>
            <input
              value={newSupplier}
              onChange={(e) => setNewSupplier(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-mono text-[10px] uppercase text-slate-400">
              Cost (JOD)
            </label>
            <input
              type="number"
              step="0.001"
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="flex items-end md:col-span-2">
            <button type="submit" className="btn-primary w-full py-2.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Piece
            </button>
          </div>
        </form>

        {/* Per-Piece Lifecycle Table */}
        <div className="surface-card mt-6 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-emerald-400" />
              <h2 className="font-display text-base font-bold text-slate-50">
                Per-Piece Purchase &amp; Resale Ledger (1:1 Integrity)
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">{pieces.length} units</span>
          </div>

          <div className="mt-4 space-y-3">
            {pieces.map((p) => {
              const profit = p.sale ? p.sale.salePrice - p.purchasePrice : null;
              const isLoss = profit !== null && profit < 0;
              return (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-800/90 bg-obsidian-950/75 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-emerald-400">{p.sku}</span>
                        <p className="font-display text-sm font-bold text-slate-100">{p.item}</p>
                        {!p.sale ? (
                          <span className="rounded-full border border-indigo-500/35 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] text-indigo-300">
                            In Stock (في المخزن)
                          </span>
                        ) : p.sale.status === "done" ? (
                          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                            Sold · Done
                          </span>
                        ) : (
                          <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                            Sold · Pending
                          </span>
                        )}
                        {isLoss && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] text-rose-300">
                            <AlertTriangle className="h-3 w-3" />
                            Below Cost Loss Flag
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-xs text-slate-400">
                        Bought from {p.supplier} on {p.purchaseDate} · Cost:{" "}
                        <span className="text-slate-200">{formatJOD(p.purchasePrice)}</span>
                        {p.sale && (
                          <>
                            {" "}
                            → Sold to {p.sale.customer} ({p.sale.saleDate}) for{" "}
                            <span className="text-emerald-300">{formatJOD(p.sale.salePrice)}</span>
                            {" · "}Profit:{" "}
                            <span className={isLoss ? "text-rose-400" : "text-emerald-300"}>
                              {profit! >= 0 ? "+" : ""}
                              {formatJOD(profit!)}
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!p.sale ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSellingId(p.id);
                            setSalePrice((p.purchasePrice + 55).toFixed(3));
                            setErrorMsg(null);
                          }}
                          className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                        >
                          <TrendingUp className="mr-1 inline h-3.5 w-3.5" />
                          Record Sale
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleSaleStatus(p.id)}
                            className="rounded-lg border border-sky-500/35 bg-sky-500/10 px-2.5 py-1.5 font-mono text-[11px] text-sky-300 hover:bg-sky-500/20"
                          >
                            <CheckCircle2 className="mr-1 inline h-3 w-3" />
                            Toggle {p.sale.status === "done" ? "Pending" : "Done"}
                          </button>
                          <button
                            type="button"
                            onClick={() => reverseSale(p.id)}
                            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 hover:text-white"
                          >
                            Return to Stock
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => deletePurchase(p)}
                        className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
                        title="Delete purchase (protected if sold)"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {sellingId === p.id && (
                    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-800 pt-4 sm:grid-cols-5">
                      <input
                        value={saleCustomer}
                        onChange={(e) => setSaleCustomer(e.target.value)}
                        placeholder="Customer"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-100"
                      />
                      <input
                        type="number"
                        step="0.001"
                        value={salePrice}
                        onChange={(e) => setSalePrice(e.target.value)}
                        placeholder="Sale Price (JOD)"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-100"
                      />
                      <input
                        type="date"
                        value={saleDate}
                        onChange={(e) => setSaleDate(e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-100"
                      />
                      <select
                        value={saleStatus}
                        onChange={(e) => setSaleStatus(e.target.value as "done" | "pending")}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-100"
                      >
                        <option value="done">Settled (Done)</option>
                        <option value="pending">Unsettled (Pending)</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => recordSale(p)}
                        className="btn-primary py-1.5 text-xs"
                      >
                        Confirm Sale
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Treasury / Expenses Strip */}
        <div className="surface-card mt-6 p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <Wallet className="h-4 w-4" />
            <h2 className="font-display text-sm font-bold text-slate-50">
              Treasury Expenses &amp; Other Income Sample
            </h2>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ledger.map((row) => (
              <div
                key={row.id}
                className="rounded-xl border border-slate-800 bg-obsidian-950/80 p-3.5"
              >
                <p className="text-xs font-semibold text-slate-100">{row.title}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">{row.date}</p>
                <p
                  className={`mt-1.5 font-mono text-sm font-bold ${
                    row.type === "income" ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {row.type === "income" ? "+" : "-"}
                  {formatJOD(row.amount)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} Ammar Al-Saadi · Interactive Sandbox Demo (Sample Data Only)
          </p>
        </div>
      </div>
    </div>
  );
}
