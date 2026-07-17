"use client";

import { useMemo, useState } from "react";
import { DRUGS, type DrugEntry } from "@/lib/reference-data";
import { PageHeader, Panel, Disclaimer, Badge, inputCls } from "./ref/RefUI";

export function DrugCenterView() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<DrugEntry | null>(null);

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return DRUGS.filter((d) => d.generic.toLowerCase().includes(query) || d.brands.some((b) => b.toLowerCase().includes(query)));
  }, [q]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="Drug Center" title="Medicine Reference" desc="Generic and brand names, dosage, side effects, contraindications, interactions, pregnancy safety, and storage." />

        <Panel id="medicine-search" title="💊 Search medicine">
          <input className={inputCls + " w-full mb-3"} placeholder="Search generic or brand name…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filtered.map((d) => (
              <button
                key={d.generic}
                onClick={() => setActive(d)}
                className={`text-left rounded-xl border p-3 transition-colors ${
                  active?.generic === d.generic ? "border-teal-400 bg-teal-50" : "border-slate-200 hover:border-teal-300 bg-white"
                }`}
              >
                <div className="font-semibold text-sm text-slate-800">{d.generic}</div>
                <div className="text-xs text-slate-500 mt-0.5">{d.drugClass}</div>
              </button>
            ))}
            {!filtered.length && <p className="text-sm text-slate-400">No matches.</p>}
          </div>
        </Panel>

        {active && (
          <Panel title={<>{active.generic} <Badge>{active.drugClass}</Badge></>}>
            <Row id="generic-brand-names" label="Brand names" value={active.brands.join(", ")} />
            <Row id="dosage" label="Dosage" value={active.dosage} />
            <Row id="side-effects" label="Side effects" value={active.sideEffects.join(", ")} />
            <Row id="contraindications" label="Contraindications" value={active.contraindications.join(", ")} />
            <Row id="drug-interactions" label="Interactions" value={active.interactions.join(", ")} />
            <Row id="pregnancy-safety" label="Pregnancy safety" value={active.pregnancy} />
            <Row id="storage-information" label="Storage" value={active.storage} last />
            <Disclaimer />
          </Panel>
        )}
      </div>
    </div>
  );
}

function Row({ id, label, value, last }: { id: string; label: string; value: string; last?: boolean }) {
  return (
    <div id={id} className={`text-sm ${last ? "" : "mb-2.5"}`}>
      <span className="font-semibold text-slate-700">{label}: </span>
      <span className="text-slate-500">{value}</span>
    </div>
  );
}
