"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-secondary py-2.5 text-xs"
    >
      <Printer className="h-3.5 w-3.5" />
      Print View
    </button>
  );
}
