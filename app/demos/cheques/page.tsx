"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Check, Printer, RotateCcw } from "lucide-react";

type BankKey = "arab" | "housing" | "jkb" | "unified";
type CurrencyKey = "JOD" | "USD" | "EUR";

const banks: Record<
  BankKey,
  { name: string; arabic: string; accent: string; border: string; code: string }
> = {
  arab: {
    name: "Arab Bank",
    arabic: "البنك العربي",
    accent: "from-sky-900 to-blue-950",
    border: "border-sky-400/40",
    code: "ABJO · 0104",
  },
  housing: {
    name: "Housing Bank",
    arabic: "بنك الإسكان للتجارة والتمويل",
    accent: "from-indigo-900 to-slate-950",
    border: "border-indigo-400/40",
    code: "HBTF · 0208",
  },
  jkb: {
    name: "Jordan Kuwait Bank",
    arabic: "البنك الأردني الكويتي",
    accent: "from-emerald-900 to-teal-950",
    border: "border-emerald-400/40",
    code: "JKBK · 0312",
  },
  unified: {
    name: "Unified Jordan Model",
    arabic: "النموذج الأردني الموحد للشيكات",
    accent: "from-slate-800 to-slate-950",
    border: "border-slate-500/40",
    code: "CBJ · 0001",
  },
};

const currencies: Record<
  CurrencyKey,
  { majorAr: string; minorAr: string; decimals: number; symbol: string }
> = {
  JOD: { majorAr: "دينار أردني", minorAr: "فلس", decimals: 3, symbol: "JOD" },
  USD: { majorAr: "دولار أمريكي", minorAr: "سنت", decimals: 2, symbol: "USD" },
  EUR: { majorAr: "يورو", minorAr: "سنت", decimals: 2, symbol: "EUR" },
};

function numberToArabicWords(n: number): string {
  if (n === 0) return "صفر";
  const ones = [
    "",
    "واحد",
    "اثنان",
    "ثلاثة",
    "أربعة",
    "خمسة",
    "ستة",
    "سبعة",
    "ثمانية",
    "تسعة",
    "عشرة",
    "أحد عشر",
    "اثنا عشر",
    "ثلاثة عشر",
    "أربعة عشر",
    "خمسة عشر",
    "ستة عشر",
    "سبعة عشر",
    "ثمانية عشر",
    "تسعة عشر",
  ];
  const tens = [
    "",
    "عشرة",
    "عشرون",
    "ثلاثون",
    "أربعون",
    "خمسون",
    "ستون",
    "سبعون",
    "ثمانون",
    "تسعون",
  ];
  const hundreds = [
    "",
    "مائة",
    "مائتان",
    "ثلاثمائة",
    "أربعمائة",
    "خمسمائة",
    "ستمائة",
    "سبعمائة",
    "ثمانمائة",
    "تسعمائة",
  ];

  function chunk(num: number): string {
    const parts: string[] = [];
    const h = Math.floor(num / 100);
    const rem = num % 100;
    if (h > 0) parts.push(hundreds[h]);
    if (rem > 0) {
      if (rem < 20) {
        parts.push(ones[rem]);
      } else {
        const u = rem % 10;
        const t = Math.floor(rem / 10);
        if (u > 0) parts.push(`${ones[u]} و${tens[t]}`);
        else parts.push(tens[t]);
      }
    }
    return parts.join(" و");
  }

  const parts: string[] = [];
  const millions = Math.floor(n / 1_000_000);
  const thousands = Math.floor((n % 1_000_000) / 1000);
  const rest = n % 1000;

  if (millions > 0) {
    if (millions === 1) parts.push("مليون");
    else if (millions === 2) parts.push("مليونان");
    else if (millions <= 10) parts.push(`${chunk(millions)} ملايين`);
    else parts.push(`${chunk(millions)} مليون`);
  }
  if (thousands > 0) {
    if (thousands === 1) parts.push("ألف");
    else if (thousands === 2) parts.push("ألفان");
    else if (thousands <= 10) parts.push(`${chunk(thousands)} آلاف`);
    else parts.push(`${chunk(thousands)} ألف`);
  }
  if (rest > 0) parts.push(chunk(rest));
  return parts.join(" و");
}

function formatArabicTafqeet(raw: string, currency: CurrencyKey): string {
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return "—";
  const cfg = currencies[currency];
  const factor = Math.pow(10, cfg.decimals);
  const totalMinor = Math.round(num * factor);
  const major = Math.floor(totalMinor / factor);
  const minor = totalMinor % factor;

  const majorText = `${numberToArabicWords(major)} ${cfg.majorAr}`;
  if (minor === 0) return `فقط ${majorText} لا غير`;
  return `فقط ${majorText} و${numberToArabicWords(minor)} ${cfg.minorAr} لا غير`;
}

export default function ChequesDemoPage() {
  const [bank, setBank] = useState<BankKey>("arab");
  const [currency, setCurrency] = useState<CurrencyKey>("JOD");
  const [payee, setPayee] = useState("شركة الأفق للتجارة والمقاولات");
  const [amount, setAmount] = useState("1450.750");
  const [date, setDate] = useState("2026-12-17");
  const [place, setPlace] = useState("عمّان - الأردن");
  const [crossing, setCrossing] = useState<"none" | "ac_payee" | "co">("ac_payee");

  const bankMeta = banks[bank];
  const curMeta = currencies[currency];

  const formattedNumber = useMemo(() => {
    const n = Number(amount);
    if (!Number.isFinite(n)) return "0.000";
    return n.toLocaleString("en-US", {
      minimumFractionDigits: curMeta.decimals,
      maximumFractionDigits: curMeta.decimals,
    });
  }, [amount, curMeta.decimals]);

  const tafqeet = useMemo(() => formatArabicTafqeet(amount, currency), [amount, currency]);

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/cheques-management-printing-system"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Cheques Case Study
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              Cheques Generator — Live Interactive Demo
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Test real-time Jordanian bank cheque synchronization, 3-decimal JOD formatting, and
              automated Arabic Tafqeet amount-in-words conversion.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setBank("arab");
                setCurrency("JOD");
                setPayee("شركة الأفق للتجارة والمقاولات");
                setAmount("1450.750");
                setCrossing("ac_payee");
              }}
              className="btn-secondary py-2 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary py-2 text-xs"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Preview
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="no-print surface-card space-y-4 p-5 lg:col-span-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Jordanian Bank Template
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(Object.keys(banks) as BankKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBank(key)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                      bank === key
                        ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                        : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <Building2 className="mb-1 h-3.5 w-3.5" />
                    {banks[key].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyKey)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="JOD">JOD (3 Decimals)</option>
                  <option value="USD">USD (2 Decimals)</option>
                  <option value="EUR">EUR (2 Decimals)</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Amount
                </label>
                <input
                  type="number"
                  step="0.001"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Payee Name (المستفيد)
              </label>
              <input
                type="text"
                dir="rtl"
                value={payee}
                onChange={(e) => setPayee(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Issue Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Place (المكان)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Crossing Option
              </label>
              <div className="mt-1.5 flex gap-2">
                {[
                  { id: "ac_payee", label: "A/C Payee Only" },
                  { id: "co", label: "& Co." },
                  { id: "none", label: "Uncrossed" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCrossing(opt.id as typeof crossing)}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-medium ${
                      crossing === opt.id
                        ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                        : "border-slate-800 bg-slate-950 text-slate-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Synchronized Cheque Canvas */}
          <div className="lg:col-span-8">
            <div
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-2xl sm:p-8 ${bankMeta.accent} ${bankMeta.border}`}
            >
              {/* Crossing watermark */}
              {crossing !== "none" && (
                <div className="pointer-events-none absolute -left-8 top-6 -rotate-45 border-y-2 border-amber-300/70 bg-amber-400/10 px-12 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-200">
                  {crossing === "ac_payee" ? "A/C PAYEE ONLY · لحساب المستفيد الأول" : "& CO."}
                </div>
              )}

              {/* Bank Top Row */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                    {bankMeta.code}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">{bankMeta.name}</p>
                  <p className="text-sm text-white/80" dir="rtl">
                    {bankMeta.arabic}
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-white/85">
                  <p>
                    <span className="text-white/50">DATE:</span> {date}
                  </p>
                  <p className="mt-1" dir="rtl">
                    {place}
                  </p>
                </div>
              </div>

              {/* Payee & Numeric Amount */}
              <div className="mt-6 grid grid-cols-1 items-center gap-4 sm:grid-cols-12" dir="rtl">
                <div className="sm:col-span-8">
                  <p className="text-[11px] text-white/60">ادفعوا لأمر / Pay against this cheque to</p>
                  <div className="mt-1 border-b border-dashed border-white/30 pb-1.5 text-lg font-bold text-white">
                    {payee || "—"}
                  </div>
                </div>
                <div className="sm:col-span-4">
                  <div
                    dir="ltr"
                    className="rounded-xl border border-white/25 bg-black/30 px-4 py-3 text-center font-mono text-lg font-bold tracking-wide text-emerald-300"
                  >
                    #{formattedNumber}# {curMeta.symbol}
                  </div>
                </div>
              </div>

              {/* Arabic Tafqeet Line */}
              <div className="mt-6" dir="rtl">
                <p className="text-[11px] text-white/60">مبلغاً وقدره / The sum of</p>
                <div className="mt-1.5 rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-base font-semibold leading-relaxed text-amber-100">
                  {tafqeet}
                </div>
              </div>

              {/* MICR Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <p className="font-mono text-xs tracking-[0.25em] text-white/55">
                  ⑈004819⑈ ⑆{bankMeta.code.replace(/[^0-9]/g, "")}0092⑆ 0001849201⑈
                </p>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                    <Check className="h-3 w-3" />
                    Print Alignment Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="no-print mt-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-400">
              <strong className="text-slate-200">Production Architecture Note:</strong> The full
              Laravel + Electron application persists issued cheques in MySQL, enforces admin
              approval middleware with SMTP email alerts, and exports mm-calibrated landscape PDFs
              via mPDF.{" "}
              <span className="mt-2 block font-mono text-[11px] text-slate-500">
                © {new Date().getFullYear()} Ammar Al-Saadi · Zero-Login Interactive Sandbox
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
