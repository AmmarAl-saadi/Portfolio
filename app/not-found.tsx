import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-architectural flex min-h-[65vh] items-center justify-center px-4">
      <div className="surface-card max-w-md p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-50">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          The page or case study you requested has moved or no longer exists.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-primary py-2.5 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <Link href="/projects" className="btn-secondary py-2.5 text-xs">
            Browse Systems
          </Link>
        </div>
      </div>
    </div>
  );
}
