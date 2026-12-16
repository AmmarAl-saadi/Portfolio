"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";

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
    roleOrTier: "Network Engineer · Shift A",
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
    const ev: DetectionEvent = { ...picked, id: `${Date.now()}`, time: new Date().toTimeString().slice(0, 8) };
    if (mode === "corporate") setCorpEvents((prev) => [ev, ...prev]);
    else setVipEvents((prev) => [ev, ...prev]);
    setLastAlert(ev);
    setCursor((c) => c + 1);
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/faceattend-ai-biometric-appliance"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to FaceAttend AI Case Study
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              FaceAttend AI — Appliance Console Simulator
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              No login required. Switch between Corporate HR and VIP Hospitality modes and simulate
              dual-RTSP ArcFace 512-d biometric events.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setMode("corporate"); setLastAlert(null); }}
              className={mode === "corporate" ? "btn-ink py-2 text-xs" : "btn-outline py-2 text-xs"}
            >
              Corporate HR
            </button>
            <button
              type="button"
              onClick={() => { setMode("hospitality"); setLastAlert(null); }}
              className={mode === "hospitality" ? "btn-ink py-2 text-xs" : "btn-outline py-2 text-xs"}
            >
              VIP Hospitality
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="panel-flat p-4">
            <p className="section-label">Vision Agent (:8765)</p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink">ONLINE · Buffalo_L</p>
          </div>
          <div className="panel-flat p-4">
            <p className="section-label">Avg Match Latency</p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink">41 ms (ArcFace 512-d)</p>
          </div>
          <div className="panel-flat p-4">
            <p className="section-label">Storage</p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink">100% Local SQLite</p>
          </div>
          <div className="panel-muted flex items-center p-3">
            <button type="button" onClick={simulateScan} className="btn-ink w-full py-2.5 text-xs">
              <Camera className="h-3.5 w-3.5" />
              Simulate RTSP Match
            </button>
          </div>
        </div>

        {lastAlert && (
          <div className="mt-5 rounded-md border border-ink bg-paper-subtle p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-ink">
                {mode === "hospitality" ? "VIP Arrival Detected" : "Attendance Logged"} — {lastAlert.person}
              </p>
              <span className="font-mono text-xs text-ink-muted">
                Cosine {(lastAlert.confidence * 100).toFixed(1)}% · {lastAlert.latencyMs}ms · {lastAlert.camera}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-secondary">{lastAlert.note}</p>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {["CAM-01 Entrance (1–2m Desk)", "CAM-02 Exit (3–6m Ceiling)"].map((cam, idx) => (
              <div key={cam} className="panel-flat p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-xs font-semibold text-ink">{cam}</p>
                  <span className="font-mono text-[10px] text-ink-muted">rtsp://192.168.1.{101 + idx}:554</span>
                </div>
                <div className="mt-3 flex h-28 items-center justify-center rounded-md border border-dashed border-rule-strong bg-paper-subtle">
                  <span className="font-mono text-xs text-ink-muted">SCRFD Face ROI · 512-d Embedding</span>
                </div>
                <div className="mt-2.5 flex justify-between font-mono text-[11px] text-ink-muted">
                  <span>15 FPS · Worker Thread #{idx + 1}</span>
                  <span>Cosine ≥ 0.42</span>
                </div>
              </div>
            ))}
          </div>

          <div className="panel-flat p-5 lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-rule pb-3">
              <h2 className="font-serif text-xl text-ink">
                {mode === "corporate" ? "Live Attendance Stream" : "VIP Arrival Chronology"}
              </h2>
              <span className="font-mono text-xs text-ink-muted">{events.length} events</span>
            </div>
            <div className="divide-y divide-rule">
              {events.map((ev) => (
                <div key={ev.id} className="py-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-ink">{ev.person}</p>
                      <p className="text-xs text-ink-muted">{ev.roleOrTier}</p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      {ev.latencyMs}ms · {ev.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ink-secondary">{ev.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t border-rule pt-3 font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} Ammar Al-Saadi · Zero-Login Interactive Sandbox
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
