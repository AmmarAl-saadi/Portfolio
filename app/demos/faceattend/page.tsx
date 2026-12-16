"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Camera,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

type Mode = "corporate" | "hospitality";

interface DetectionEvent {
  id: string;
  time: string;
  person: string;
  roleOrTier: string;
  camera: "CAM-01 Entrance" | "CAM-02 Exit";
  latencyMs: number;
  confidence: number;
  note: string;
}

const initialCorpEvents: DetectionEvent[] = [
  {
    id: "e1",
    time: "08:54:12",
    person: "Tariq Al-Mansour",
    roleOrTier: "Senior Network Engineer · Shift A",
    camera: "CAM-01 Entrance",
    latencyMs: 39,
    confidence: 0.94,
    note: "On-time Check-In (within grace window)",
  },
  {
    id: "e2",
    time: "09:14:03",
    person: "Lina Haddad",
    roleOrTier: "Finance Lead · Shift A",
    camera: "CAM-01 Entrance",
    latencyMs: 44,
    confidence: 0.91,
    note: "Late arrival flagged (+14 min)",
  },
];

const initialVipEvents: DetectionEvent[] = [
  {
    id: "v1",
    time: "19:22:08",
    person: "Eng. Khalid Al-Nasser",
    roleOrTier: "Platinum VIP · 14th Visit",
    camera: "CAM-01 Entrance",
    latencyMs: 41,
    confidence: 0.96,
    note: "Prefers Terrace Table 4 · Espresso Double · Nut Allergy",
  },
];

const sampleDetections: Record<Mode, Omit<DetectionEvent, "id" | "time">[]> = {
  corporate: [
    {
      person: "Ammar Al-Saadi",
      roleOrTier: "Software Engineer · Shift A",
      camera: "CAM-01 Entrance",
      latencyMs: 36,
      confidence: 0.97,
      note: "Verified ArcFace 512-d Check-In · Logged to SQLite WAL",
    },
    {
      person: "Rami Khoury",
      roleOrTier: "IT Operations · Shift A",
      camera: "CAM-02 Exit",
      latencyMs: 42,
      confidence: 0.93,
      note: "Check-Out Recorded · 8h 22m Shift + 0.3h Overtime",
    },
    {
      person: "Dina Al-Masri",
      roleOrTier: "HR Manager · Admin",
      camera: "CAM-01 Entrance",
      latencyMs: 45,
      confidence: 0.92,
      note: "On-time Check-In · Payroll Ledger Updated",
    },
  ],
  hospitality: [
    {
      person: "Dr. Samer Barakat",
      roleOrTier: "Diamond VIP · 9th Visit",
      camera: "CAM-01 Entrance",
      latencyMs: 38,
      confidence: 0.95,
      note: "Window Lounge Booth · Sparkling Water · Gluten-Free Menu",
    },
    {
      person: "Nadia Al-Tamimi",
      roleOrTier: "Gold Member · 6th Visit",
      camera: "CAM-01 Entrance",
      latencyMs: 43,
      confidence: 0.92,
      note: "Quiet Corner Table · Turkish Coffee Medium",
    },
  ],
};

export default function FaceAttendDemoPage() {
  const [mode, setMode] = useState<Mode>("corporate");
  const [corpEvents, setCorpEvents] = useState<DetectionEvent[]>(initialCorpEvents);
  const [vipEvents, setVipEvents] = useState<DetectionEvent[]>(initialVipEvents);
  const [cursor, setCursor] = useState(0);
  const [lastAlert, setLastAlert] = useState<DetectionEvent | null>(null);

  const events = mode === "corporate" ? corpEvents : vipEvents;

  function simulateScan() {
    const pool = sampleDetections[mode];
    const picked = pool[cursor % pool.length];
    const now = new Date().toTimeString().slice(0, 8);
    const ev: DetectionEvent = {
      ...picked,
      id: `${Date.now()}`,
      time: now,
    };
    if (mode === "corporate") {
      setCorpEvents((prev) => [ev, ...prev]);
    } else {
      setVipEvents((prev) => [ev, ...prev]);
    }
    setLastAlert(ev);
    setCursor((c) => c + 1);
  }

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/faceattend-ai-biometric-appliance"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to FaceAttend AI Case Study
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              FaceAttend AI — Live Appliance Console Simulator
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Interactive simulation of the dual-mode on-premise biometric console (Laravel 11 :8000
              + Python InsightFace Vision Agent :8765).
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("corporate");
                setLastAlert(null);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                mode === "corporate"
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Corporate HR Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("hospitality");
                setLastAlert(null);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                mode === "hospitality"
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              VIP Hospitality Mode
            </button>
          </div>
        </div>

        {/* Live Telemetry Bar */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Vision Agent (:8765)</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              ONLINE · Buffalo_L
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Avg Inference Latency</p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-100">41 ms (ArcFace 512-d)</p>
          </div>
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Data Sovereignty</p>
            <p className="mt-1 font-mono text-sm font-bold text-sky-300">100% Local SQLite</p>
          </div>
          <div className="surface-card flex items-center justify-center p-3">
            <button type="button" onClick={simulateScan} className="btn-primary w-full py-2.5 text-xs">
              <Camera className="h-4 w-4" />
              Simulate RTSP Face Match
            </button>
          </div>
        </div>

        {/* Instant Reception Alert Banner */}
        {lastAlert && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/45 bg-emerald-500/10 p-4">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-emerald-500/20 p-2 text-emerald-300">
                {mode === "hospitality" ? (
                  <Sparkles className="h-5 w-5" />
                ) : (
                  <Bell className="h-5 w-5" />
                )}
              </div>
              <div>
                <p className="font-display text-sm font-bold text-emerald-200">
                  {mode === "hospitality" ? "VIP Arrival Detected" : "Biometric Event Logged"} —{" "}
                  {lastAlert.person}
                </p>
                <p className="mt-0.5 text-xs text-slate-200">{lastAlert.note}</p>
              </div>
            </div>
            <div className="font-mono text-xs text-emerald-300">
              Cosine: {(lastAlert.confidence * 100).toFixed(1)}% · {lastAlert.latencyMs}ms ·{" "}
              {lastAlert.camera}
            </div>
          </div>
        )}

        {/* Dual Camera Feed + Live Log Table */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {["CAM-01 Entrance (1–2m Desk Preset)", "CAM-02 Exit (3–6m Ceiling Preset)"].map(
              (cam, idx) => (
                <div
                  key={cam}
                  className="surface-card relative overflow-hidden p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-slate-200">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      {cam}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      rtsp://192.168.1.{101 + idx}:554
                    </span>
                  </div>
                  <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-slate-800 bg-obsidian-950/90">
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed border-emerald-400/60">
                      <span className="font-mono text-[10px] text-emerald-300">SCRFD ROI</span>
                      <span className="absolute -top-2.5 right-1 rounded bg-emerald-500 px-1 font-mono text-[9px] font-bold text-slate-950">
                        512-d
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>15 FPS · Thread #{idx + 1}</span>
                    <span className="text-emerald-400">Cosine Threshold ≥ 0.42</span>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="surface-card p-5 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                {mode === "corporate" ? (
                  <Users className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                )}
                <h2 className="font-display text-base font-bold text-slate-50">
                  {mode === "corporate"
                    ? "Real-Time Corporate Attendance Stream"
                    : "VIP Reception Arrival Chronology"}
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">{events.length} events</span>
            </div>

            <div className="mt-4 space-y-3">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-slate-800/90 bg-obsidian-950/75 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-100">{ev.person}</p>
                      <p className="text-xs text-slate-400">{ev.roleOrTier}</p>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                        {ev.latencyMs}ms
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                        <Clock className="mr-1 inline h-3 w-3" />
                        {ev.time}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {ev.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                In production, FaceAttend AI runs 24/7 offline via a 1-click Windows appliance
                installer with zero terminal windows and audit-ready PDF payroll exports.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
