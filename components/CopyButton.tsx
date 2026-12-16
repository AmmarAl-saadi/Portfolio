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
      className={`inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink ${className}`}
      aria-label={`Copy ${label || value}`}
      title={`Copy ${value}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-ink" />
          <span className="font-medium text-ink">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-ink-muted" />
          <span className="underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
            {label || value}
          </span>
        </>
      )}
    </button>
  );
}
