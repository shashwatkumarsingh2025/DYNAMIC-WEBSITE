"use client";

import { ANATOMY_SYSTEMS } from "@/lib/reference-data";
import { PageHeader, Panel } from "./ref/RefUI";

const ANCHORS: Record<string, string> = {
  "Skeletal System (Bones)": "bones",
  "Muscular System (Muscles)": "muscles",
  "Cardiovascular System (Heart)": "heart",
  "Nervous System (Brain)": "brain",
  "Respiratory System (Lungs)": "lungs",
  "Digestive System (Liver)": "liver",
  "Urinary System (Kidneys)": "kidneys",
};

export function AnatomyView() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="Anatomy" title="Human Body Systems" desc="An overview of the major organ systems and how they work together." />
        <div id="human-body-systems" />
        {ANATOMY_SYSTEMS.map((s) => (
          <Panel key={s.name} id={ANCHORS[s.name]} title={`${s.icon} ${s.name}`}>
            <p className="text-sm text-slate-500 mb-2">{s.desc}</p>
            <ul className="list-disc list-inside text-sm text-slate-500 space-y-0.5">
              {s.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </Panel>
        ))}
      </div>
    </div>
  );
}
