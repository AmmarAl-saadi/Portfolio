"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
}

export default function CopyButton({ value, label, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-700 hover:text-brand-700 ${className}`}
      aria-label={`Copy ${label || value}`}
      title={`Copy ${value}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-brand-700" />
          <span className="font-semibold text-brand-700">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-ink-muted" />
          <span>{label || value}</span>
        </>
      )}
    </button>
  );
}
