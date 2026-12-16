"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, Cpu, RefreshCw, Shield, Terminal, Zap } from "lucide-react";
import CopyButton from "@/components/CopyButton";

const initialLogs = [
  "[INFO] Agent: Loaded config.yaml (DXGI Desktop Duplication enabled)",
  "[INFO] Agent: Generated mediamtx.yml binding 0.0.0.0:8554 (IPv4-safe)",
  "[INFO] Encoder: Selected hardware encoder h264_nvenc (NVIDIA GPU)",
  "[INFO] MediaMTX: RTSP/ONVIF listener active on :8554",
  "[INFO] Watchdog: Pipeline healthy — Hikvision/Dahua NVR stream locked",
];

export default function ScreenToNvrDemoPage() {
  const [pcIp, setPcIp] = useState("192.168.1.50");
  const [port, setPort] = useState("8554");
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("nvr_stream_2026");
  const [encoder, setEncoder] = useState<"h264_nvenc" | "h264_qsv" | "libx264">("h264_nvenc");
  const [fps, setFps] = useState("15");
  const [resolution, setResolution] = useState("1920x1080");
  const [restarts, setRestarts] = useState(0);
  const [recovering, setRecovering] = useState(false);
  const [logs, setLogs] = useState<string[]>(initialLogs);

  const rtspUrl = `rtsp://${user}:${pass}@${pcIp}:${port}/onvif/device_service`;

  function simulateWatchdogRecovery() {
    if (recovering) return;
    setRecovering(true);
    const ts = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [
      `[${ts}] [WARN] Watchdog: Display resolution change detected — FFmpeg exited (code 1)`,
      `[${ts}] [INFO] Watchdog: Re-initializing DXGI capture + ${encoder} (${resolution} @ ${fps}fps)...`,
      ...prev,
    ]);
    setTimeout(() => {
      const ts2 = new Date().toTimeString().slice(0, 8);
      setRestarts((r) => r + 1);
      setRecovering(false);
      setLogs((prev) => [
        `[${ts2}] [INFO] Watchdog: Stream recovered in 1.2s — NVR recording uninterrupted`,
        ...prev,
      ]);
    }, 900);
  }

  return (
    <div className="bg-architectural py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/projects/pc-screen-to-nvr-streaming-agent"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to PC Screen-to-NVR Case Study
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-50 sm:text-3xl">
              PC Screen-to-NVR Agent — Live Status Dashboard (:8080)
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Interactive replica of the local Waitress/Flask operations console with live RTSP URL
              generator and auto-recovering Python ServiceWatchdog simulation.
            </p>
          </div>
          <button
            type="button"
            onClick={simulateWatchdogRecovery}
            className="btn-primary py-2.5 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${recovering ? "animate-spin" : ""}`} />
            {recovering ? "Watchdog Restarting..." : "Simulate Display Change / Recovery"}
          </button>
        </div>

        {/* Status Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Pipeline State</p>
            <p
              className={`mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold ${
                recovering ? "text-amber-300" : "text-emerald-300"
              }`}
            >
              <Activity className="h-4 w-4" />
              {recovering ? "RECOVERING" : "STREAMING"}
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Active Encoder</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-sky-300">
              <Cpu className="h-4 w-4" />
              {encoder}
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Target Profile</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-slate-100">
              <Zap className="h-4 w-4 text-amber-300" />
              {resolution} · {fps} FPS
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase text-slate-400">Auto-Recoveries</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-slate-100">
              <Shield className="h-4 w-4 text-emerald-400" />
              {restarts} handled
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Config Builder */}
          <div className="surface-card space-y-4 p-5 lg:col-span-5">
            <h2 className="font-display text-base font-bold text-slate-50">
              config.yaml &amp; NVR RTSP Builder
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] text-slate-400">Workstation IP</label>
                <input
                  value={pcIp}
                  onChange={(e) => setPcIp(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400">RTSP Port</label>
                <input
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] text-slate-400">RTSP Username</label>
                <input
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400">RTSP Password</label>
                <input
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-mono text-[11px] text-slate-400">Encoder</label>
                <select
                  value={encoder}
                  onChange={(e) => setEncoder(e.target.value as typeof encoder)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 font-mono text-xs text-slate-100"
                >
                  <option value="h264_nvenc">NVENC (GPU)</option>
                  <option value="h264_qsv">Intel QSV</option>
                  <option value="libx264">libx264 (CPU)</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400">Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 font-mono text-xs text-slate-100"
                >
                  <option value="1920x1080">1080p</option>
                  <option value="1280x720">720p</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400">FPS</label>
                <select
                  value={fps}
                  onChange={(e) => setFps(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 font-mono text-xs text-slate-100"
                >
                  <option value="10">10 FPS</option>
                  <option value="15">15 FPS</option>
                  <option value="30">30 FPS</option>
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-obsidian-950 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Hikvision / Dahua / VLC RTSP URL
                </span>
                <CopyButton value={rtspUrl} label="Copy URL" />
              </div>
              <p className="mt-2 break-all font-mono text-xs text-slate-200">{rtspUrl}</p>
            </div>
          </div>

          {/* Live Watchdog Console */}
          <div className="surface-card flex flex-col p-5 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <h2 className="font-display text-base font-bold text-slate-50">
                  agent.log — ServiceWatchdog Live Telemetry
                </h2>
              </div>
              <span className="font-mono text-[11px] text-emerald-400">PID 4820 · Healthy</span>
            </div>

            <div className="mt-4 flex-1 space-y-2 rounded-xl border border-slate-800 bg-obsidian-950 p-4 font-mono text-xs">
              {logs.map((line, i) => (
                <p
                  key={`${line}-${i}`}
                  className={
                    line.includes("[WARN]")
                      ? "text-amber-300"
                      : line.includes("recovered")
                      ? "text-emerald-300"
                      : "text-slate-300"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
