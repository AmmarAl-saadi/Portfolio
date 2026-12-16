import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="section-label">404</p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-ink">Page not found</h1>
        <p className="mt-3 text-sm text-ink-secondary">
          The page or project you requested does not exist.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-ink text-xs">
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
          <Link href="/projects" className="btn-outline text-xs">
            Selected Works
          </Link>
        </div>
      </div>
    </div>
  );
}
