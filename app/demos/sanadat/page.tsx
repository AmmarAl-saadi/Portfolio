"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Plus, Printer, RotateCcw } from "lucide-react";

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

const voucherLabels: Record<VoucherType, { ar: string; en: string }> = {
  maintenance: { ar: "سند صيانة", en: "Maintenance" },
  delivery: { ar: "سند تسليم", en: "Delivery" },
  receipt: { ar: "سند استلام", en: "Receipt" },
  site_report: { ar: "كشف موقع", en: "Site Report" },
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

  const [vType, setVType] = useState<VoucherType>("maintenance");
  const [client, setClient] = useState("مؤسسة النخبة للأنظمة");
  const [itemText, setItemText] = useState("صيانة جهاز بصمة + تحديث إعدادات الشبكة");
  const [notes, setNotes] = useState("تم الفحص والتأكد من استقرار الاتصال.");
  const [newTask, setNewTask] = useState("");

  const selected = vouchers.find((v) => v.id === selectedId) || vouchers[0];
  const visibleVouchers = filter === "all" ? vouchers : vouchers.filter((v) => v.type === filter);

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
      items: itemText.split("+").map((s) => s.trim()).filter(Boolean),
      notes: notes.trim(),
    };
    setVouchers((prev) => [created, ...prev]);
    setSelectedId(created.id);
  }

  function approveVoucher(id: string) {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: v.status === "Approved" ? "Pending" : "Approved" } : v))
    );
  }

  function toggleTask(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [{ id: `t-${Date.now()}`, title: newTask.trim(), assignee: "Field Engineer", done: false }, ...prev]);
    setNewTask("");
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="no-print flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/sanadat-arabic-voucher-task-platform"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sanadat Case Study
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Sanadat (سندات) — Interactive Vouchers &amp; Tasks Demo
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              No login required. Issue numbered Arabic vouchers, toggle admin approvals, preview
              print-ready RTL layouts, and track field technician tasks.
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
              className="btn-outline py-2 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button type="button" onClick={() => window.print()} className="btn-ink py-2 text-xs">
              <Printer className="h-3.5 w-3.5" />
              Print Voucher
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Form + Tasks */}
          <div className="no-print space-y-6 lg:col-span-5">
            <form onSubmit={createVoucher} className="panel-flat space-y-3.5 p-5">
              <p className="section-label">Issue New Voucher</p>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(voucherLabels) as VoucherType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setVType(t)}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium ${
                      vType === t
                        ? "border-ink bg-ink text-paper"
                        : "border-rule bg-paper text-ink-secondary hover:border-ink"
                    }`}
                  >
                    {voucherLabels[t].ar} · {voucherLabels[t].en}
                  </button>
                ))}
              </div>
              <div>
                <label className="section-label block">Client Name (اسم العميل)</label>
                <input dir="rtl" value={client} onChange={(e) => setClient(e.target.value)} className="input-editorial mt-1" />
              </div>
              <div>
                <label className="section-label block">Items (separate with +)</label>
                <input dir="rtl" value={itemText} onChange={(e) => setItemText(e.target.value)} className="input-editorial mt-1" />
              </div>
              <div>
                <label className="section-label block">Notes (الملاحظات)</label>
                <input dir="rtl" value={notes} onChange={(e) => setNotes(e.target.value)} className="input-editorial mt-1" />
              </div>
              <button type="submit" className="btn-ink w-full py-2 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Generate Numbered Voucher
              </button>
            </form>

            <div className="panel-flat p-5">
              <div className="flex items-baseline justify-between">
                <p className="section-label">Technician Tasks</p>
                <span className="font-mono text-xs text-ink-muted">
                  {tasks.filter((t) => t.done).length}/{tasks.length} done
                </span>
              </div>
              <form onSubmit={addTask} className="mt-3 flex gap-2">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Assign field task..."
                  className="input-editorial text-xs"
                />
                <button type="submit" className="btn-outline shrink-0 px-3 py-1.5 text-xs">
                  Add
                </button>
              </form>
              <ul className="mt-3 divide-y divide-rule border-t border-rule">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`flex w-full items-start gap-2.5 py-2.5 text-left text-xs ${
                        task.done ? "text-ink-muted line-through" : "text-ink"
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          task.done ? "border-ink bg-ink text-paper" : "border-rule-strong"
                        }`}
                      >
                        {task.done && <Check className="h-3 w-3" />}
                      </span>
                      <span>{task.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Printable Voucher + Archive */}
          <div className="space-y-6 lg:col-span-7">
            <div dir="rtl" className="print-sheet panel-flat p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <span className="rounded border border-rule bg-paper-subtle px-2.5 py-0.5 text-xs font-medium text-ink">
                    {voucherLabels[selected.type].ar} · {voucherLabels[selected.type].en}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                    سند عمليات رقم {selected.number}
                  </h2>
                </div>
                <div className="text-left font-mono text-xs text-ink-muted" dir="ltr">
                  <p>Date: {selected.date}</p>
                  <p className="mt-1">Status: {selected.status}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div className="panel-muted p-3">
                  <p className="text-[11px] text-ink-muted">العميل / الجهة</p>
                  <p className="mt-0.5 font-medium text-ink">{selected.client}</p>
                </div>
                <div className="panel-muted p-3">
                  <p className="text-[11px] text-ink-muted">المهندس المسؤول</p>
                  <p className="mt-0.5 font-medium text-ink">{selected.technician}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-ink-muted">البنود والأعمال المنفذة</p>
                <ul className="mt-2 divide-y divide-rule border-y border-rule">
                  {selected.items.map((it, idx) => (
                    <li key={`${it}-${idx}`} className="flex items-center gap-3 py-2.5 text-sm text-ink">
                      <span className="font-mono text-xs text-ink-muted">0{idx + 1}</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.notes && (
                <p className="mt-4 text-xs text-ink-secondary">
                  <strong className="text-ink">ملاحظات: </strong>
                  {selected.notes}
                </p>
              )}

              <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => approveVoucher(selected.id)}
                  className="btn-outline py-1.5 text-xs"
                >
                  {selected.status === "Approved" ? "Mark Pending" : "Approve Voucher"}
                </button>
                <span className="font-mono text-[11px] text-ink-muted" dir="ltr">
                  © {new Date().getFullYear()} Ammar Al-Saadi
                </span>
              </div>
            </div>

            <div className="no-print panel-flat p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                <p className="section-label">Archive ({visibleVouchers.length})</p>
                <div className="flex flex-wrap gap-3 text-xs">
                  {(["all", "maintenance", "delivery", "receipt", "site_report"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      className={
                        filter === f ? "font-semibold text-ink underline underline-offset-4" : "text-ink-muted hover:text-ink"
                      }
                    >
                      {f === "all" ? "All" : voucherLabels[f].en}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-rule">
                {visibleVouchers.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={`flex w-full items-center justify-between py-3 text-left text-xs ${
                      selected.id === v.id ? "font-semibold text-ink" : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <span>
                      <span className="font-mono">{v.number}</span> · {v.client}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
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
