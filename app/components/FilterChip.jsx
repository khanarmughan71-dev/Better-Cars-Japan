"use client";

import { X } from "lucide-react";

export default function FilterChip({ label, value, onRemove }) {
  if (!value || value === "All") return null;

  return (
    <div
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-emerald-500/30
        bg-emerald-500/10
        px-4
        py-2
        text-sm
        transition
      "
    >
      <span className="text-slate-300">
        <span className="font-medium text-white">{label}:</span> {value}
      </span>

      <button
        onClick={onRemove}
        className="
          rounded-full
          p-1
          transition
          hover:bg-red-500
          hover:text-white
        "
      >
        <X size={14} />
      </button>
    </div>
  );
}
