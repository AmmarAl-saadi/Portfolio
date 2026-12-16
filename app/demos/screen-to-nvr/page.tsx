"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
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
      `[${ts}] [WARN] Watchdog: Display resolution changed — FFmpeg exited (code 1)`,
      `[${ts}] [INFO] Watchdog: Restarting DXGI + ${encoder} (${resolution} @ ${fps}fps)...`,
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
    <div className="py-10 sm:py-14">
      <div className="container-editorial">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
          <div>
            <Link
              href="/projects/pc-screen-to-nvr-streaming-agent"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to PC Screen-to-NVR Case Study
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              PC Screen-to-NVR Agent — Status Dashboard (:8080)
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
              No login required. Generate Hikvision/Dahua RTSP stream URLs and simulate an
              auto-recovering Python ServiceWatchdog restart.
            </p>
          </div>
          <button type="button" onClick={simulateWatchdogRecovery} className="btn-ink py-2 text-xs">
            <RefreshCw className={`h-3.5 w-3.5 ${recovering ? "animate-spin" : ""}`} />
            {recovering ? "Recovering..." : "Simulate Watchdog Recovery"}
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="panel-flat p-4">
            <dt className="section-label">Pipeline</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-ink">
              {recovering ? "RECOVERING" : "STREAMING"}
            </dd>
          </div>
          <div className="panel-flat p-4">
            <dt className="section-label">Encoder</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-ink">{encoder}</dd>
          </div>
          <div className="panel-flat p-4">
            <dt className="section-label">Profile</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-ink">{resolution} · {fps} FPS</dd>
          </div>
          <div className="panel-flat p-4">
            <dt className="section-label">Auto-Recoveries</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-ink">{restarts} handled</dd>
          </div>
        </dl>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="panel-flat space-y-4 p-5 lg:col-span-5">
            <p className="section-label">config.yaml &amp; RTSP URL Builder</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="section-label block">PC IP</label>
                <input value={pcIp} onChange={(e) => setPcIp(e.target.value)} className="input-editorial mt-1 font-mono text-xs" />
              </div>
              <div>
                <label className="section-label block">RTSP Port</label>
                <input value={port} onChange={(e) => setPort(e.target.value)} className="input-editorial mt-1 font-mono text-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="section-label block">Username</label>
                <input value={user} onChange={(e) => setUser(e.target.value)} className="input-editorial mt-1 font-mono text-xs" />
              </div>
              <div>
                <label className="section-label block">Password</label>
                <input value={pass} onChange={(e) => setPass(e.target.value)} className="input-editorial mt-1 font-mono text-xs" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="section-label block">Encoder</label>
                <select value={encoder} onChange={(e) => setEncoder(e.target.value as typeof encoder)} className="input-editorial mt-1 font-mono text-xs">
                  <option value="h264_nvenc">NVENC</option>
                  <option value="h264_qsv">Intel QSV</option>
                  <option value="libx264">libx264</option>
                </select>
              </div>
              <div>
                <label className="section-label block">Res</label>
                <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="input-editorial mt-1 font-mono text-xs">
                  <option value="1920x1080">1080p</option>
                  <option value="1280x720">720p</option>
                </select>
              </div>
              <div>
                <label className="section-label block">FPS</label>
                <select value={fps} onChange={(e) => setFps(e.target.value)} className="input-editorial mt-1 font-mono text-xs">
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="30">30</option>
                </select>
              </div>
            </div>

            <div className="panel-muted p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="section-label">NVR RTSP Endpoint</span>
                <CopyButton value={rtspUrl} label="Copy URL" />
              </div>
              <p className="mt-2 break-all font-mono text-xs text-ink">{rtspUrl}</p>
            </div>
          </div>

          <div className="panel-flat flex flex-col p-5 lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-rule pb-3">
              <p className="section-label">agent.log — ServiceWatchdog Output</p>
              <span className="font-mono text-[11px] text-ink-muted">PID 4820</span>
            </div>
            <div className="mt-4 flex-1 space-y-2 rounded-md border border-rule bg-paper-subtle p-4 font-mono text-xs text-ink-secondary">
              {logs.map((line, i) => (
                <p key={`${line}-${i}`} className={line.includes("[WARN]") ? "font-semibold text-ink" : ""}>
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-4 font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} Ammar Al-Saadi · Zero-Login Interactive Sandbox
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
