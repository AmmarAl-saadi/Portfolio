"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Plus, RotateCcw, Trash2 } from "lucide-react";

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
    sale: { customer: "Tariq Trading", saleDate: "2026-11-09", salePrice: 825.5, status: "done" },
  },
  {
    id: "p2",
    sku: "SF-1002",
    item: "Ubiquiti UniFi 24-Port PoE Switch",
    supplier: "Levant Supply Co.",
    purchaseDate: "2026-11-12",
    purchasePrice: 245.25,
    sale: { customer: "Horizon Offices", saleDate: "2026-11-15", salePrice: 315.0, status: "done" },
  },
  {
    id: "p3",
    sku: "SF-1003",
    item: "Dell UltraSharp 27 4K Monitor",
    supplier: "Al-Noor Wholesale",
    purchaseDate: "2026-11-20",
    purchasePrice: 340.0,
    sale: { customer: "Studio Nine", saleDate: "2026-12-01", salePrice: 410.0, status: "pending" },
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

    const totalExpenses = ledger.filter((l) => l.type === "expense").reduce((a, r) => a + r.amount, 0);
    const otherIncome = ledger.filter((l) => l.type === "income").reduce((a, r) => a + r.amount, 0);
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
          ? { ...p, sale: { customer: saleCustomer.trim() || "Client", saleDate, salePrice: sp, status: saleStatus } }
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
      setErrorMsg("Referential Integrity Guard: Cannot delete a purchase with an active sale. Return it to stock first.");
      return;
    }
    setErrorMsg(null);
    setPieces((prev) => prev.filter((p) => p.id !== piece.id));
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/safi-merchant-profit-treasury"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Safi Case Study
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Safi (صافي) — Interactive Profit &amp; Inventory Demo
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              No login required. Test Safi&apos;s accounting rules: 3-decimal JOD precision,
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
            className="btn-outline py-2 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Data
          </button>
        </div>

        {errorMsg && (
          <div className="mt-5 flex items-center gap-2.5 rounded-md border border-red-300 bg-red-50 p-3.5 text-xs text-red-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* KPI Strip */}
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="panel-flat p-5">
            <dt className="section-label">Net Profit (Settled)</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{formatJOD(metrics.netProfit)}</dd>
            <p className="mt-1 text-xs text-ink-muted">Gross + Other Income − Expenses</p>
          </div>
          <div className="panel-flat p-5">
            <dt className="section-label">Gross Profit (Done)</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{formatJOD(metrics.grossProfit)}</dd>
            <p className="mt-1 text-xs text-ink-muted">Pending excluded: {formatJOD(metrics.pendingProfit)}</p>
          </div>
          <div className="panel-flat p-5">
            <dt className="section-label">Operating Expenses</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{formatJOD(metrics.totalExpenses)}</dd>
            <p className="mt-1 text-xs text-ink-muted">Other Income: +{formatJOD(metrics.otherIncome)}</p>
          </div>
          <div className="panel-flat p-5">
            <dt className="section-label">In-Stock Inventory</dt>
            <dd className="mt-1.5 font-mono text-xl font-semibold text-ink">{metrics.inStockCount} Pieces</dd>
            <p className="mt-1 text-xs text-ink-muted">Cost basis: {formatJOD(metrics.inStockValue)}</p>
          </div>
        </dl>

        {/* Add Purchase */}
        <form onSubmit={addPurchase} className="panel-muted mt-6 grid grid-cols-1 gap-3 p-5 md:grid-cols-12">
          <div className="md:col-span-5">
            <label className="section-label block">New Inventory Piece</label>
            <input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="e.g. HP EliteBook 840 G10"
              className="input-editorial mt-1"
            />
          </div>
          <div className="md:col-span-3">
            <label className="section-label block">Supplier</label>
            <input
              value={newSupplier}
              onChange={(e) => setNewSupplier(e.target.value)}
              className="input-editorial mt-1"
            />
          </div>
          <div className="md:col-span-2">
            <label className="section-label block">Cost (JOD)</label>
            <input
              type="number"
              step="0.001"
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              className="input-editorial mt-1 font-mono"
            />
          </div>
          <div className="flex items-end md:col-span-2">
            <button type="submit" className="btn-ink w-full py-2 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Piece
            </button>
          </div>
        </form>

        {/* Ledger */}
        <div className="panel-flat mt-6 p-5 sm:p-6">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <h2 className="font-serif text-xl text-ink">Per-Piece Purchase &amp; Resale Ledger</h2>
            <span className="font-mono text-xs text-ink-muted">{pieces.length} units</span>
          </div>

          <div className="divide-y divide-rule">
            {pieces.map((p) => {
              const profit = p.sale ? p.sale.salePrice - p.purchasePrice : null;
              const isLoss = profit !== null && profit < 0;
              return (
                <div key={p.id} className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-ink-muted">{p.sku}</span>
                        <p className="text-sm font-semibold text-ink">{p.item}</p>
                        <span className="rounded border border-rule bg-paper-subtle px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                          {!p.sale
                            ? "In Stock"
                            : p.sale.status === "done"
                            ? "Sold · Done"
                            : "Sold · Pending"}
                        </span>
                        {isLoss && (
                          <span className="rounded border border-red-300 bg-red-50 px-2 py-0.5 font-mono text-[10px] text-red-800">
                            Loss Flag
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        Bought from {p.supplier} ({p.purchaseDate}) · Cost {formatJOD(p.purchasePrice)}
                        {p.sale && (
                          <>
                            {" "}
                            → Sold to {p.sale.customer} ({p.sale.saleDate}) for{" "}
                            <span className="text-ink">{formatJOD(p.sale.salePrice)}</span> · Profit{" "}
                            <span className={isLoss ? "font-semibold text-red-700" : "font-semibold text-ink"}>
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
                          className="btn-ink py-1.5 text-xs"
                        >
                          Record Sale
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleSaleStatus(p.id)}
                            className="btn-outline py-1.5 text-xs"
                          >
                            Mark {p.sale.status === "done" ? "Pending" : "Done"}
                          </button>
                          <button
                            type="button"
                            onClick={() => reverseSale(p.id)}
                            className="btn-outline py-1.5 text-xs"
                          >
                            Return to Stock
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => deletePurchase(p)}
                        className="rounded-md border border-rule p-1.5 text-ink-muted hover:border-ink hover:text-ink"
                        title="Delete purchase (protected if sold)"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {sellingId === p.id && (
                    <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-rule pt-4 sm:grid-cols-5">
                      <input
                        value={saleCustomer}
                        onChange={(e) => setSaleCustomer(e.target.value)}
                        placeholder="Customer"
                        className="input-editorial text-xs"
                      />
                      <input
                        type="number"
                        step="0.001"
                        value={salePrice}
                        onChange={(e) => setSalePrice(e.target.value)}
                        className="input-editorial font-mono text-xs"
                      />
                      <input
                        type="date"
                        value={saleDate}
                        onChange={(e) => setSaleDate(e.target.value)}
                        className="input-editorial font-mono text-xs"
                      />
                      <select
                        value={saleStatus}
                        onChange={(e) => setSaleStatus(e.target.value as "done" | "pending")}
                        className="input-editorial text-xs"
                      >
                        <option value="done">Settled (Done)</option>
                        <option value="pending">Unsettled (Pending)</option>
                      </select>
                      <button type="button" onClick={() => recordSale(p)} className="btn-ink py-1.5 text-xs">
                        Confirm Sale
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Treasury Strip */}
        <div className="panel-muted mt-6 p-5">
          <p className="section-label">Treasury Sample Entries</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ledger.map((row) => (
              <div key={row.id} className="panel-flat p-3.5">
                <p className="text-xs font-medium text-ink">{row.title}</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted">{row.date}</p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-ink">
                  {row.type === "income" ? "+" : "−"}
                  {formatJOD(row.amount)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-ink-muted">
            © {new Date().getFullYear()} Ammar Al-Saadi · Zero-Login Interactive Sandbox
          </p>
        </div>
      </div>
    </div>
  );
}
