"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FileText,
  Plus,
  Printer,
  RotateCcw,
} from "lucide-react";

type VoucherType = "maintenance" | "delivery" | "receipt" | "site_report";

interface Voucher {
  id: string;
  number: string;
  type: VoucherType;
  client: string;
  technician: string;
  date: string;
  status: "Approved" | "Pending";
  items: string[];
  notes: string;
}

interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  done: boolean;
}

const voucherLabels: Record<VoucherType, { ar: string; en: string; badge: string }> = {
  maintenance: {
    ar: "سند صيانة",
    en: "Maintenance",
    badge: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  },
  delivery: {
    ar: "سند تسليم",
    en: "Delivery",
    badge: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
  },
  receipt: {
    ar: "سند استلام",
    en: "Receipt",
    badge: "border-sky-500/35 bg-sky-500/10 text-sky-300",
  },
  site_report: {
    ar: "كشف موقع",
    en: "Site Report",
    badge: "border-indigo-500/35 bg-indigo-500/10 text-indigo-300",
  },
};

const initialVouchers: Voucher[] = [
  {
    id: "v1",
    number: "SND-2026-0104",
    type: "delivery",
    client: "شركة الأفق التجارية",
    technician: "Ammar Al-Saadi",
    date: "2026-12-16",
    status: "Approved",
    items: ["2x ZKTeco Biometric Terminal", "1x 16-Port Managed PoE Switch", "Cat6 Patch Cables"],
    notes: "تم التسليم والتركيب والتشغيل بحالة ممتازة.",
  },
  {
    id: "v2",
    number: "SND-2026-0103",
    type: "maintenance",
    client: "مجمع الأعمال الحديث",
    technician: "Omar K.",
    date: "2026-12-15",
    status: "Approved",
    items: ["Hikvision 16-Ch NVR Firmware Update", "Remote Mobile Viewing Reconfiguration"],
    notes: "تمت الصيانة وتفعيل الربط عن بُعد على هواتف الإدارة.",
  },
  {
    id: "v3",
    number: "SND-2026-0102",
    type: "site_report",
    client: "مستودعات الشرق اللوجستية",
    technician: "Ammar Al-Saadi",
    date: "2026-12-14",
    status: "Pending",
    items: ["Site survey for 8 Outdoor IP Cameras", "Rack Cabinet & Fiber Uplink Assessment"],
    notes: "بانتظار اعتماد عرض السعر من الإدارة.",
  },
];

const initialTasks: TaskItem[] = [
  { id: "t1", title: "Configure VLAN & Gateway for Floor 3 Branch", assignee: "Ammar", done: true },
  { id: "t2", title: "Enroll 18 staff fingerprints on ZKTeco Terminal", assignee: "Ammar", done: false },
  { id: "t3", title: "Issue Delivery Voucher SND-2026-0105 after printer install", assignee: "Field Team", done: false },
];

export default function SanadatDemoPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>(initialVouchers);
  const [selectedId, setSelectedId] = useState<string>(initialVouchers[0].id);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [filter, setFilter] = useState<VoucherType | "all">("all");

  // Create voucher form
  const [vType, setVType] = useState<VoucherType>("maintenance");
  const [client, setClient] = useState("مؤسسة النخبة للأنظمة");
  const [itemText, setItemText] = useState("صيانة جهاز بصمة + تحديث إعدادات الشبكة");
  const [notes, setNotes] = useState("تم الفحص والتأكد من استقرار الاتصال.");

  // New task input
  const [newTask, setNewTask] = useState("");

  const selected = vouchers.find((v) => v.id === selectedId) || vouchers[0];
  const visibleVouchers =
    filter === "all" ? vouchers : vouchers.filter((v) => v.type === filter);

  function createVoucher(e: React.FormEvent) {
    e.preventDefault();
    if (!client.trim()) return;
    const seq = 105 + (vouchers.length - initialVouchers.length);
    const created: Voucher = {
      id: `v-${Date.now()}`,
      number: `SND-2026-0${seq}`,
      type: vType,
      client: client.trim(),
      technician: "Ammar Al-Saadi",
      date: "2026-12-17",
      status: "Pending",
      items: itemText
        .split("+")
        .map((s) => s.trim())
        .filter(Boolean),
      notes: notes.trim(),
    };
    setVouchers((prev) => [created, ...prev]);
    setSelectedId(created.id);
  }

  function approveVoucher(id: string) {
    setVouchers((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, status: v.status === "Approved" ? "Pending" : "Approved" } : v
      )
    );
  }

  function toggleTask(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: `t-${Date.now()}`, title: newTask.trim(), assignee: "Field Engineer", done: false },
      ...prev,
    ]);
    setNewTask("");
  }

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/sanadat-arabic-voucher-task-platform"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sanadat Case Study
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              Sanadat (سندات) — Interactive Vouchers &amp; Tasks Demo
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              No login required. Issue numbered Arabic operational vouchers (سند صيانة / تسليم /
              استلام / كشف موقع), toggle admin approvals, preview RTL print documents, and manage
              technician tasks.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setVouchers(initialVouchers);
                setTasks(initialTasks);
                setSelectedId(initialVouchers[0].id);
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
              Print Voucher
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Issue New Voucher + Task Board */}
          <div className="no-print space-y-6 lg:col-span-5">
            <form onSubmit={createVoucher} className="surface-card space-y-3.5 p-5">
              <div className="flex items-center gap-2 text-emerald-400">
                <FileText className="h-4 w-4" />
                <h2 className="font-display text-base font-bold text-slate-50">
                  Issue New Sequential Voucher
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(voucherLabels) as VoucherType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setVType(t)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      vType === t
                        ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                        : "border-slate-800 bg-slate-950 text-slate-300"
                    }`}
                  >
                    {voucherLabels[t].ar} · {voucherLabels[t].en}
                  </button>
                ))}
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400">
                  Client Name (اسم العميل)
                </label>
                <input
                  dir="rtl"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400">
                  Line Items (separate with +)
                </label>
                <input
                  dir="rtl"
                  value={itemText}
                  onChange={(e) => setItemText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400">
                  Field Notes (الملاحظات)
                </label>
                <input
                  dir="rtl"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-2.5 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Generate Numbered Voucher
              </button>
            </form>

            {/* Technician Task Board */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-400">
                  <ClipboardList className="h-4 w-4" />
                  <h2 className="font-display text-base font-bold text-slate-50">
                    Field Team Task Checklist
                  </h2>
                </div>
                <span className="font-mono text-xs text-emerald-400">
                  {tasks.filter((t) => t.done).length}/{tasks.length} Done
                </span>
              </div>

              <form onSubmit={addTask} className="mt-3 flex gap-2">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Assign new technician task..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100"
                />
                <button type="submit" className="btn-secondary px-3 py-1.5 text-xs">
                  Add
                </button>
              </form>

              <ul className="mt-3 space-y-2">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors ${
                        task.done
                          ? "border-emerald-500/30 bg-emerald-500/10 text-slate-400 line-through"
                          : "border-slate-800 bg-obsidian-950/70 text-slate-200 hover:border-slate-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          task.done ? "text-emerald-400" : "text-slate-600"
                        }`}
                      />
                      <span>{task.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Live Printable RTL Voucher Preview + Archive */}
          <div className="space-y-6 lg:col-span-7">
            {/* Printable Voucher Document */}
            <div
              dir="rtl"
              className="print-sheet rounded-2xl border border-slate-700 bg-slate-950/95 p-6 shadow-2xl sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${voucherLabels[selected.type].badge}`}
                  >
                    {voucherLabels[selected.type].ar} · {voucherLabels[selected.type].en}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-50 print:text-slate-950">
                    سند عمليات رقم {selected.number}
                  </h3>
                </div>
                <div className="text-left font-mono text-xs text-slate-400" dir="ltr">
                  <p>Date: {selected.date}</p>
                  <p className="mt-1">
                    Status:{" "}
                    <span
                      className={
                        selected.status === "Approved" ? "text-emerald-400" : "text-amber-300"
                      }
                    >
                      {selected.status}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] text-slate-400">العميل / الجهة</p>
                  <p className="mt-1 font-semibold text-slate-100">{selected.client}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] text-slate-400">المهندس المسؤول</p>
                  <p className="mt-1 font-semibold text-slate-100">{selected.technician}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-400">البنود والأعمال المنفذة</p>
                <ul className="mt-2 space-y-2">
                  {selected.items.map((it, idx) => (
                    <li
                      key={`${it}-${idx}`}
                      className="flex items-center gap-2 rounded-lg border border-slate-800/80 bg-slate-900/40 px-3 py-2 text-sm text-slate-200"
                    >
                      <span className="font-mono text-xs text-emerald-400">0{idx + 1}</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.notes && (
                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-xs text-slate-300">
                  <strong className="text-slate-100">ملاحظات: </strong>
                  {selected.notes}
                </div>
              )}

              <div className="no-print mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => approveVoucher(selected.id)}
                  className="btn-secondary py-2 text-xs"
                >
                  {selected.status === "Approved" ? "Mark Pending" : "Approve Voucher (Admin)"}
                </button>
                <span className="font-mono text-[11px] text-slate-500" dir="ltr">
                  © {new Date().getFullYear()} Ammar Al-Saadi · DomPDF / Ar-PHP Ready
                </span>
              </div>
            </div>

            {/* Archive Filter */}
            <div className="no-print surface-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-sm font-bold text-slate-50">
                  Voucher Archive ({visibleVouchers.length})
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(["all", "maintenance", "delivery", "receipt", "site_report"] as const).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFilter(f)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                          filter === f
                            ? "bg-emerald-500 text-slate-950 font-semibold"
                            : "bg-slate-900 text-slate-400 hover:text-white"
                        }`}
                      >
                        {f === "all" ? "All" : voucherLabels[f].en}
                      </button>
                    )
                  )}
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {visibleVouchers.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      selected.id === v.id
                        ? "border-emerald-500/50 bg-emerald-500/10"
                        : "border-slate-800 bg-obsidian-950/60 hover:border-slate-700"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-emerald-300">{v.number}</span>
                      <span className="ml-2 text-xs text-slate-200">{v.client}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {voucherLabels[v.type].en} · {v.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
