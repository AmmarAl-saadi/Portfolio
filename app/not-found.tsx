import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="section-eyebrow">404</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ink">Page not found</h1>
        <p className="mt-3 text-sm text-ink-secondary">
          The page or project you requested does not exist.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-primary text-xs">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back Home
          </Link>
          <Link href="/demos" className="btn-secondary text-xs">
            Live Demos
          </Link>
        </div>
      </div>
    </div>
  );
}
