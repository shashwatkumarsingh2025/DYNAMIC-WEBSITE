"use client";

import { useMemo, useState } from "react";
import { DISEASES, type DiseaseEntry } from "@/lib/reference-data";
import { PageHeader, Panel, Disclaimer, inputCls } from "./ref/RefUI";

export function DiseaseCenterView() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<DiseaseEntry | null>(null);

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return DISEASES.filter((d) => d.name.toLowerCase().includes(query) || d.symptoms.some((s) => s.includes(query)));
  }, [q]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="Disease Center" title="Diseases A–Z" desc="Symptoms, causes, risk factors, diagnosis, treatment, prevention, and prognosis for each condition." />

        <Panel id="diseases-a-z" title="🦠 Search diseases">
          <input className={inputCls + " w-full mb-3"} placeholder="Search by name or symptom…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filtered.map((d) => (
              <button
                key={d.name}
                onClick={() => setActive(d)}
                className={`text-left rounded-xl border p-3 transition-colors ${
                  active?.name === d.name ? "border-teal-400 bg-teal-50" : "border-slate-200 hover:border-teal-300 bg-white"
                }`}
              >
                <div className="font-semibold text-sm text-slate-800">{d.name}</div>
                <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{d.symptoms.slice(0, 3).join(", ")}…</div>
              </button>
            ))}
            {!filtered.length && <p className="text-sm text-slate-400">No matches.</p>}
          </div>
        </Panel>

        {active && (
          <Panel title={active.name}>
            <DetailRow id="symptoms" label="Symptoms" items={active.symptoms} />
            <DetailRow id="causes" label="Causes" items={active.causes} />
            <DetailRow id="risk-factors" label="Risk Factors" items={active.riskFactors} />
            <DetailRow id="diagnosis" label="Diagnosis" items={active.diagnosis} />
            <DetailRow id="treatment" label="Treatment" items={active.treatment} />
            <DetailRow id="prevention" label="Prevention" items={active.prevention} />
            <div id="prognosis">
              <div className="text-xs font-bold text-slate-600 mb-1">Prognosis</div>
              <p className="text-sm text-slate-500">{active.prognosis}</p>
            </div>
            <Disclaimer />
          </Panel>
        )}
      </div>
    </div>
  );
}

function DetailRow({ id, label, items }: { id: string; label: string; items: string[] }) {
  return (
    <div id={id} className="mb-3">
      <div className="text-xs font-bold text-slate-600 mb-1">{label}</div>
      <ul className="list-disc list-inside text-sm text-slate-500 space-y-0.5">
        {items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    </div>
  );
}
