"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PageHeader, Panel, Disclaimer, ResultBox, Btn, Field, inputCls, Badge } from "./ref/RefUI";

export function DoctorPortalView() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="Doctor Portal" title="Clinician Workspace" desc="Demo clinician dashboard for managing patients, schedules, and documentation." />

        <Panel id="patient-management" title="🩺 Patient Management">
          <SimpleTable
            head={["Patient", "Age", "Last Visit", "Status"]}
            rows={[
              ["R. Sharma", "54", "Jul 2026", <Badge key="1">Stable</Badge>],
              ["P. Iyer", "32", "Jul 2026", <Badge key="2" tone="amber">Follow-up due</Badge>],
              ["K. Menon", "67", "Jun 2026", <Badge key="3" tone="red">Needs review</Badge>],
            ]}
          />
        </Panel>

        <Panel id="appointment-schedule" title="📅 Appointment Schedule (today)">
          <SimpleTable
            head={["Time", "Patient", "Reason"]}
            rows={[
              ["09:00", "R. Sharma", "Diabetes follow-up"],
              ["10:30", "P. Iyer", "New patient consult"],
              ["13:00", "K. Menon", "Lab review"],
            ]}
          />
        </Panel>

        <RxGenerator />
        <ClinicalNotes />

        <Panel id="medical-reports" title="📋 Medical Reports">
          <SimpleTable
            head={["Report", "Patient", "Date"]}
            rows={[
              ["Discharge summary", "K. Menon", "Jun 2026"],
              ["Referral letter", "P. Iyer", "Jul 2026"],
            ]}
          />
        </Panel>
      </div>
    </div>
  );
}

function SimpleTable({ head, rows }: { head: string[]; rows: (string | ReactNode)[][] }) {
  return (
    <table className="w-full text-sm">
      <thead><tr className="text-left text-xs text-slate-400 uppercase">{head.map((h) => <th key={h} className="pb-2">{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-slate-100">
            {r.map((c, j) => <td key={j} className="py-2 text-slate-700">{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RxGenerator() {
  const [patient, setPatient] = useState(""); const [med, setMed] = useState(""); const [instr, setInstr] = useState("");
  const [rx, setRx] = useState<{ p: string; m: string; i: string; date: string } | null>(null);
  const gen = () => { if (!med.trim()) return; setRx({ p: patient || "Patient", m: med, i: instr || "As directed", date: new Date().toLocaleDateString() }); };
  return (
    <Panel id="prescription-generator" title="💊 Prescription Generator">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Field label="Patient name"><input className={inputCls} placeholder="Patient name" value={patient} onChange={(e) => setPatient(e.target.value)} /></Field>
        <Field label="Medicine"><input className={inputCls} placeholder="e.g. Amoxicillin 500mg" value={med} onChange={(e) => setMed(e.target.value)} /></Field>
        <Field label="Instructions"><input className={inputCls} placeholder="e.g. 1 tab TID x 5 days" value={instr} onChange={(e) => setInstr(e.target.value)} /></Field>
      </div>
      <div className="mt-3"><Btn onClick={gen}>Generate prescription</Btn></div>
      {rx && (
        <ResultBox>
          <div className="font-mono text-sm leading-7">
            <strong>Rx</strong><br />Patient: {rx.p}<br />Date: {rx.date}<br />
            ————————————<br />
            {rx.m}<br />{rx.i}
          </div>
          <Disclaimer text="Demo prescription generator — not a controlled or verified prescribing system." />
        </ResultBox>
      )}
    </Panel>
  );
}

function ClinicalNotes() {
  const [notes, setNotes] = useState<{ date: string; text: string }[]>([]);
  const [text, setText] = useState("");
  useEffect(() => {
    try { const raw = localStorage.getItem("dr_shashwat_clinical_notes"); if (raw) setNotes(JSON.parse(raw)); } catch { /* ignore */ }
  }, []);
  const add = () => {
    if (!text.trim()) return;
    const next = [{ date: new Date().toLocaleString(), text }, ...notes].slice(0, 20);
    setNotes(next); setText("");
    try { localStorage.setItem("dr_shashwat_clinical_notes", JSON.stringify(next)); } catch { /* ignore */ }
  };
  return (
    <Panel id="clinical-notes" title="📝 Clinical Notes">
      <Field label="New note">
        <textarea rows={3} className={inputCls} placeholder="SOAP note, observations, plan…" value={text} onChange={(e) => setText(e.target.value)} />
      </Field>
      <div className="mt-3"><Btn onClick={add}>Save note</Btn></div>
      {notes.length > 0 && (
        <div className="mt-3 space-y-2">
          {notes.map((n, i) => (
            <div key={i} className="text-sm border-t border-slate-100 pt-2">
              <div className="text-[11px] font-mono text-slate-400">{n.date}</div>
              <div className="text-slate-700">{n.text}</div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}
