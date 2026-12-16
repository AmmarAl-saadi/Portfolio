"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Printer, RotateCcw } from "lucide-react";

type BankKey = "arab" | "housing" | "jkb" | "unified";
type CurrencyKey = "JOD" | "USD" | "EUR";

const banks: Record<BankKey, { name: string; arabic: string; code: string }> = {
  arab: { name: "Arab Bank", arabic: "البنك العربي", code: "ABJO · 0104" },
  housing: { name: "Housing Bank", arabic: "بنك الإسكان للتجارة والتمويل", code: "HBTF · 0208" },
  jkb: { name: "Jordan Kuwait Bank", arabic: "البنك الأردني الكويتي", code: "JKBK · 0312" },
  unified: { name: "Unified Jordan Model", arabic: "النموذج الأردني الموحد للشيكات", code: "CBJ · 0001" },
};

const currencies: Record<CurrencyKey, { majorAr: string; minorAr: string; decimals: number; symbol: string }> = {
  JOD: { majorAr: "دينار أردني", minorAr: "فلس", decimals: 3, symbol: "JOD" },
  USD: { majorAr: "دولار أمريكي", minorAr: "سنت", decimals: 2, symbol: "USD" },
  EUR: { majorAr: "يورو", minorAr: "سنت", decimals: 2, symbol: "EUR" },
};

function numberToArabicWords(n: number): string {
  if (n === 0) return "صفر";
  const ones = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
  const tens = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
  const hundreds = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

  function chunk(num: number): string {
    const parts: string[] = [];
    const h = Math.floor(num / 100);
    const rem = num % 100;
    if (h > 0) parts.push(hundreds[h]);
    if (rem > 0) {
      if (rem < 20) parts.push(ones[rem]);
      else {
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
    return n.toLocaleString("en-US", { minimumFractionDigits: curMeta.decimals, maximumFractionDigits: curMeta.decimals });
  }, [amount, curMeta.decimals]);

  const tafqeet = useMemo(() => formatArabicTafqeet(amount, currency), [amount, currency]);

  return (
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="no-print flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/cheques-management-printing-system"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Cheques Case Study
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Cheques Generator — Interactive Preview Demo
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              No login required. Test 4 Jordanian bank layouts, 3-decimal JOD formatting, crossing
              marks, and real-time Arabic Tafqeet amount-in-words conversion.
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
              className="btn-outline py-2 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button type="button" onClick={() => window.print()} className="btn-ink py-2 text-xs">
              <Printer className="h-3.5 w-3.5" />
              Print Preview
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="no-print panel-flat space-y-4 p-5 lg:col-span-4">
            <div>
              <p className="section-label">Jordanian Bank Template</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(Object.keys(banks) as BankKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBank(key)}
                    className={`rounded-md border px-2.5 py-2 text-left text-xs font-medium ${
                      bank === key
                        ? "border-ink bg-ink text-paper"
                        : "border-rule bg-paper text-ink-secondary hover:border-ink"
                    }`}
                  >
                    {banks[key].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="section-label block">Currency</label>
                <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyKey)} className="input-editorial mt-1">
                  <option value="JOD">JOD (3 Dec)</option>
                  <option value="USD">USD (2 Dec)</option>
                  <option value="EUR">EUR (2 Dec)</option>
                </select>
              </div>
              <div>
                <label className="section-label block">Amount</label>
                <input type="number" step="0.001" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} className="input-editorial mt-1 font-mono" />
              </div>
            </div>

            <div>
              <label className="section-label block">Payee Name (المستفيد)</label>
              <input dir="rtl" value={payee} onChange={(e) => setPayee(e.target.value)} className="input-editorial mt-1" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="section-label block">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-editorial mt-1 font-mono text-xs" />
              </div>
              <div>
                <label className="section-label block">Place</label>
                <input dir="rtl" value={place} onChange={(e) => setPlace(e.target.value)} className="input-editorial mt-1" />
              </div>
            </div>

            <div>
              <label className="section-label block">Crossing</label>
              <div className="mt-1.5 flex gap-2">
                {[
                  { id: "ac_payee", label: "A/C Payee" },
                  { id: "co", label: "& Co." },
                  { id: "none", label: "None" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCrossing(opt.id as typeof crossing)}
                    className={`flex-1 rounded-md border px-2 py-1.5 text-xs ${
                      crossing === opt.id ? "border-ink bg-ink text-paper" : "border-rule bg-paper text-ink-secondary"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Crisp Physical Bank Cheque Paper Simulation */}
          <div className="lg:col-span-8">
            <div className="print-sheet relative overflow-hidden rounded-lg border-2 border-ink bg-white p-6 sm:p-8">
              {crossing !== "none" && (
                <div className="pointer-events-none absolute -left-8 top-6 -rotate-45 border-y-2 border-ink bg-paper-subtle px-12 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
                  {crossing === "ac_payee" ? "A/C PAYEE ONLY" : "& CO."}
                </div>
              )}

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">{bankMeta.code}</p>
                  <p className="mt-1 font-serif text-xl font-medium text-ink">{bankMeta.name}</p>
                  <p className="text-sm text-ink-secondary" dir="rtl">{bankMeta.arabic}</p>
                </div>
                <div className="text-right font-mono text-xs text-ink-secondary">
                  <p>DATE: {date}</p>
                  <p className="mt-1" dir="rtl">{place}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-4 sm:grid-cols-12" dir="rtl">
                <div className="sm:col-span-8">
                  <p className="text-[11px] text-ink-muted">ادفعوا لأمر / Pay against this cheque to</p>
                  <div className="mt-1 border-b border-dashed border-ink pb-1.5 text-lg font-semibold text-ink">
                    {payee || "—"}
                  </div>
                </div>
                <div className="sm:col-span-4">
                  <div dir="ltr" className="rounded-md border border-ink bg-paper-subtle px-3 py-2.5 text-center font-mono text-base font-semibold text-ink">
                    #{formattedNumber}# {curMeta.symbol}
                  </div>
                </div>
              </div>

              <div className="mt-6" dir="rtl">
                <p className="text-[11px] text-ink-muted">مبلغاً وقدره / The sum of</p>
                <div className="mt-1.5 rounded-md border border-rule bg-paper-subtle px-4 py-3 text-base font-medium text-ink">
                  {tafqeet}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4 font-mono text-xs text-ink-muted">
                <p className="tracking-[0.2em]">⑈004819⑈ ⑆{bankMeta.code.replace(/[^0-9]/g, "")}0092⑆ 0001849201⑈</p>
                <span>Print Alignment Ready</span>
              </div>
            </div>

            <p className="no-print mt-4 font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} Ammar Al-Saadi · Zero-Login Interactive Sandbox (Full Laravel + Electron app persists history &amp; exports mPDF reports)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
