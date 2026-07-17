"use client";

import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-bold uppercase tracking-wider text-teal-600 mb-1">{eyebrow}</div>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      <p className="text-sm text-slate-500 mt-1 max-w-xl">{desc}</p>
    </div>
  );
}

export function Panel({ title, children, id }: { title: ReactNode; children: ReactNode; id?: string }) {
  return (
    <div id={id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-4 scroll-mt-4">
      <h2 className="text-base font-bold text-slate-800 mb-3">{title}</h2>
      {children}
    </div>
  );
}

export function Disclaimer({ text }: { text?: string }) {
  return (
    <div className="mt-3 flex gap-2 items-start text-[11.5px] text-amber-800 bg-amber-50 border-l-2 border-amber-400 rounded-lg px-3 py-2">
      <AlertTriangle size={14} className="flex-shrink-0 mt-0.5 text-amber-500" />
      <span>
        {text ||
          "This content is for general education only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified clinician."}
      </span>
    </div>
  );
}

export function ResultBox({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-sm text-slate-700">
      {children}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      {children}
    </label>
  );
}

export const inputCls =
  "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 outline-none focus:border-teal-400 focus:bg-white transition-colors";

export function Btn({ children, onClick, variant = "solid" }: { children: ReactNode; onClick?: () => void; variant?: "solid" | "ghost" }) {
  return (
    <button
      onClick={onClick}
      className={
        variant === "solid"
          ? "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
          : "inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors"
      }
    >
      {children}
    </button>
  );
}

export function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
        active
          ? "bg-teal-600 border-teal-600 text-white font-semibold"
          : "bg-slate-50 border-slate-200 text-slate-600 hover:border-teal-300"
      }`}
    >
      {label}
    </button>
  );
}

export function Badge({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "amber" | "red" }) {
  const map = {
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
  };
  return <span className={`inline-block px-2 py-0.5 rounded-full text-[10.5px] font-bold ${map[tone]}`}>{children}</span>;
}
