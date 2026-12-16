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
  tone: string;
}

const catalog: Product[] = [
  { id: "b1", en: "Tailored Charcoal Overshirt", ar: "قميص جاكيت مصمم — فحمي", categoryEn: "Outerwear", categoryAr: "جاكيتات", priceJod: 42.0, sizes: ["S", "M", "L", "XL"], tone: "bg-[#262624]" },
  { id: "b2", en: "Sandstone Heavyweight Hoodie", ar: "هودي قطن فاخر — رملي", categoryEn: "Essentials", categoryAr: "أساسيات", priceJod: 34.5, sizes: ["S", "M", "L", "XL"], tone: "bg-[#D8D3C8]" },
  { id: "b3", en: "Amman Linen Relaxed Shirt", ar: "قميص كتان صيفي — عمّان", categoryEn: "Shirts", categoryAr: "قمصان", priceJod: 28.0, sizes: ["M", "L", "XL"], tone: "bg-[#ECE9E1]" },
  { id: "b4", en: "Structured Merino Knit Polo", ar: "بولو صوف ميرينو محبوك", categoryEn: "Knitwear", categoryAr: "تريكو", priceJod: 38.0, sizes: ["S", "M", "L"], tone: "bg-[#4A4945]" },
];

interface CartItem {
  key: string;
  product: Product;
  size: string;
  qty: number;
}

export default function BradaDemoPage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({ b1: "M", b2: "L", b3: "M", b4: "M" });
  const [cart, setCart] = useState<CartItem[]>([]);
  const isAr = lang === "ar";

  function addToCart(product: Product) {
    const size = selectedSizes[product.id] || product.sizes[0];
    const key = `${product.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { key, product, size, qty: 1 }];
    });
  }

  function removeFromCart(key: string) {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }

  const total = cart.reduce((sum, c) => sum + c.product.priceJod * c.qty, 0);

  return (
    <div className="py-10 sm:py-14" dir={isAr ? "rtl" : "ltr"}>
      <div className="container-editorial">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/brada-bilingual-apparel-commerce"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {isAr ? "العودة لدراسة حالة BRADA" : "Back to BRADA Case Study"}
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              {isAr ? "BRADA — عرض تفاعلي لمتجر الأزياء" : "BRADA — Bilingual RTL/LTR Storefront Demo"}
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              {isAr
                ? "جرّب التبديل الفوري بين العربية والإنجليزية، اختيار المقاسات، وسلة التسوق بدون تسجيل دخول."
                : "No login required. Test live Arabic (RTL) / English (LTR) switching, sizes, and JOD bag totals."}
            </p>
          </div>
          <button type="button" onClick={() => setLang((l) => (l === "en" ? "ar" : "en"))} className="btn-ink py-2 text-xs">
            <Globe className="h-3.5 w-3.5" />
            {isAr ? "English (LTR)" : "العربية (RTL)"}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {catalog.map((p) => (
              <div key={p.id} className="panel-flat flex flex-col justify-between p-5">
                <div>
                  <div className={`h-32 rounded-md border border-rule ${p.tone}`} />
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] text-ink-muted">{isAr ? p.categoryAr : p.categoryEn}</span>
                    <span className="font-mono text-sm font-semibold text-ink">{p.priceJod.toFixed(2)} JOD</span>
                  </div>
                  <h2 className="mt-1 font-serif text-xl text-ink">{isAr ? p.ar : p.en}</h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSizes((prev) => ({ ...prev, [p.id]: sz }))}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                          (selectedSizes[p.id] || p.sizes[0]) === sz
                            ? "border-ink bg-ink text-paper"
                            : "border-rule bg-paper text-ink-secondary"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="button" onClick={() => addToCart(p)} className="btn-outline mt-5 w-full py-2 text-xs">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {isAr ? "أضف إلى السلة" : "Add to Bag"}
                </button>
              </div>
            ))}
          </div>

          <aside className="panel-flat flex flex-col justify-between p-5 lg:col-span-4">
            <div>
              <div className="flex items-baseline justify-between border-b border-rule pb-3">
                <h2 className="font-serif text-xl text-ink">{isAr ? "سلة التسوق" : "Shopping Bag"}</h2>
                <span className="font-mono text-xs text-ink-muted">{cart.reduce((s, c) => s + c.qty, 0)}</span>
              </div>
              {cart.length === 0 ? (
                <p className="mt-6 text-center text-xs text-ink-muted">
                  {isAr ? "السلة فارغة — أضف منتجات للتجربة." : "Bag is empty — add items to preview checkout."}
                </p>
              ) : (
                <ul className="mt-3 divide-y divide-rule">
                  {cart.map((c) => (
                    <li key={c.key} className="flex items-center justify-between py-3 text-xs">
                      <div>
                        <p className="font-medium text-ink">{isAr ? c.product.ar : c.product.en}</p>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {c.size} × {c.qty} · {(c.product.priceJod * c.qty).toFixed(2)} JOD
                        </p>
                      </div>
                      <button type="button" onClick={() => removeFromCart(c.key)} className="text-ink-muted hover:text-ink">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-6 border-t border-rule pt-4">
              <div className="flex items-baseline justify-between font-mono text-sm">
                <span className="text-ink-muted">{isAr ? "المجموع" : "Total"}</span>
                <span className="font-semibold text-ink">{total.toFixed(2)} JOD</span>
              </div>
              <p className="mt-4 font-mono text-[10px] text-ink-muted">
                © {new Date().getFullYear()} Ammar Al-Saadi · github.com/AmmarAl-saadi/BRADA
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
