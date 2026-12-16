"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Globe, ShoppingBag, Trash2 } from "lucide-react";

interface Product {
  id: string;
  en: string;
  ar: string;
  categoryEn: string;
  categoryAr: string;
  priceJod: number;
  sizes: string[];
  swatch: string;
}

const catalog: Product[] = [
  {
    id: "b1",
    en: "Obsidian Tailored Overshirt",
    ar: "قميص جاكيت مصمم — أوبسيديان",
    categoryEn: "Outerwear",
    categoryAr: "معاطف وجاكيتات",
    priceJod: 42.0,
    sizes: ["S", "M", "L", "XL"],
    swatch: "from-slate-800 to-slate-950",
  },
  {
    id: "b2",
    en: "Sandstone Heavyweight Hoodie",
    ar: "هودي قطن فاخر — رملي",
    categoryEn: "Essentials",
    categoryAr: "أساسيات يومية",
    priceJod: 34.5,
    sizes: ["S", "M", "L", "XL"],
    swatch: "from-stone-700 to-stone-900",
  },
  {
    id: "b3",
    en: "Amman Linen Relaxed Shirt",
    ar: "قميص كتان صيفي — عمّان",
    categoryEn: "Shirts",
    categoryAr: "قمصان",
    priceJod: 28.0,
    sizes: ["M", "L", "XL"],
    swatch: "from-emerald-900 to-slate-950",
  },
  {
    id: "b4",
    en: "Structured Merino Knit Polo",
    ar: "بولو صوف ميرينو محبوك",
    categoryEn: "Knitwear",
    categoryAr: "تريكو",
    priceJod: 38.0,
    sizes: ["S", "M", "L"],
    swatch: "from-indigo-900 to-slate-950",
  },
];

interface CartItem {
  key: string;
  product: Product;
  size: string;
  qty: number;
}

export default function BradaDemoPage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    b1: "M",
    b2: "L",
    b3: "M",
    b4: "M",
  });
  const [cart, setCart] = useState<CartItem[]>([]);

  const isAr = lang === "ar";

  function addToCart(product: Product) {
    const size = selectedSizes[product.id] || product.sizes[0];
    const key = `${product.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { key, product, size, qty: 1 }];
    });
  }

  function removeFromCart(key: string) {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }

  const total = cart.reduce((sum, c) => sum + c.product.priceJod * c.qty, 0);

  return (
    <div className="bg-architectural py-10 sm:py-14" dir={isAr ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/brada-bilingual-apparel-commerce"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {isAr ? "العودة لدراسة حالة BRADA" : "Back to BRADA Case Study"}
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              {isAr
                ? "BRADA — عرض تفاعلي لمتجر الأزياء ثنائي اللغة"
                : "BRADA Commerce — Bilingual RTL/LTR Storefront Demo"}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              {isAr
                ? "جرّب التبديل الفوري بين العربية (RTL) والإنجليزية (LTR)، اختيار المقاسات، وسلة التسوق بدون تسجيل دخول."
                : "No login required. Test instant Arabic (RTL) / English (LTR) localization, size variants, and live JOD cart totals."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLang((l) => (l === "en" ? "ar" : "en"))}
            className="btn-primary py-2.5 text-xs"
          >
            <Globe className="h-4 w-4" />
            {isAr ? "Switch to English (LTR)" : "التبديل للعربية (RTL)"}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Storefront Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {catalog.map((p) => (
              <div key={p.id} className="surface-card flex flex-col justify-between overflow-hidden p-5">
                <div>
                  <div
                    className={`flex h-36 items-end justify-between rounded-xl border border-white/10 bg-gradient-to-br p-4 ${p.swatch}`}
                  >
                    <span className="rounded-md bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white/80">
                      {isAr ? p.categoryAr : p.categoryEn}
                    </span>
                    <span className="font-mono text-sm font-bold text-emerald-300">
                      {p.priceJod.toFixed(2)} JOD
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-base font-bold text-slate-50">
                    {isAr ? p.ar : p.en}
                  </h2>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSizes((prev) => ({ ...prev, [p.id]: sz }))}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                          (selectedSizes[p.id] || p.sizes[0]) === sz
                            ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                            : "border-slate-800 bg-slate-950 text-slate-400"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(p)}
                  className="btn-secondary mt-5 w-full py-2 text-xs"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-emerald-400" />
                  {isAr ? "أضف إلى السلة" : "Add to Bag"}
                </button>
              </div>
            ))}
          </div>

          {/* Live Cart Panel */}
          <aside className="surface-card flex flex-col justify-between p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="font-display text-base font-bold text-slate-50">
                  {isAr ? "سلة التسوق" : "Shopping Bag"}
                </h2>
                <span className="font-mono text-xs text-emerald-400">
                  {cart.reduce((s, c) => s + c.qty, 0)} {isAr ? "قطعة" : "items"}
                </span>
              </div>

              {cart.length === 0 ? (
                <p className="mt-6 text-center text-xs text-slate-500">
                  {isAr ? "السلة فارغة — أضف منتجات للتجربة." : "Bag is empty — add items to preview checkout."}
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {cart.map((c) => (
                    <li
                      key={c.key}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian-950/70 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-100">
                          {isAr ? c.product.ar : c.product.en}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {c.size} × {c.qty} · {(c.product.priceJod * c.qty).toFixed(2)} JOD
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(c.key)}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-slate-400">{isAr ? "المجموع" : "Total"}</span>
                <span className="font-bold text-emerald-300">{total.toFixed(2)} JOD</span>
              </div>
              <p className="mt-4 font-mono text-[10px] text-slate-500">
                © {new Date().getFullYear()} Ammar Al-Saadi · Laravel 12 Source on github.com/AmmarAl-saadi/BRADA
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
