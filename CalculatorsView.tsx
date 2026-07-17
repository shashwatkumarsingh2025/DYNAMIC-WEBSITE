"use client";

import { useState } from "react";
import { PageHeader, Panel, Disclaimer, ResultBox, Btn, Field, inputCls, Chip } from "./ref/RefUI";

function Result({ big, sub }: { big: string; sub?: string }) {
  return (
    <ResultBox>
      <div className="text-xl font-bold text-slate-800">{big}</div>
      {sub && <div className="text-sm text-slate-500 mt-1">{sub}</div>}
      <Disclaimer text="Calculator output is for educational purposes and should be confirmed by a clinician before use in care decisions." />
    </ResultBox>
  );
}

export function CalculatorsView() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="Medical Calculators" title="Clinical Calculators" desc="Fully functional, formula-based calculators. All computation happens locally in your browser." />
        <BMICalc />
        <BMRCalc />
        <BodyFatCalc />
        <DueDateCalc />
        <GFRCalc />
        <CrClCalc />
        <ScoreCalc
          id="cha2ds2-vasc"
          title="❤️ CHA₂DS₂-VASc Score"
          items={["Congestive heart failure (+1)", "Hypertension (+1)", "Age ≥75 (+2)", "Diabetes (+1)", "Prior stroke/TIA/embolism (+2)", "Vascular disease (+1)", "Age 65–74 (+1)", "Female sex (+1)"]}
          interpret={(score) => (score === 0 ? "Low stroke risk" : score === 1 ? "Low-moderate — consider anticoagulation" : "Anticoagulation typically recommended (guideline-dependent)")}
        />
        <ScoreCalc
          id="wells-score"
          title="🫁 Wells Score (Pulmonary Embolism)"
          items={["Clinical signs of DVT (+3)", "PE is #1 diagnosis (+3)", "Heart rate >100 (+1.5)", "Immobilization/surgery in last 4wk (+1.5)", "Previous DVT/PE (+1.5)", "Hemoptysis (+1)", "Malignancy (+1)"]}
          interpret={(score) => (score < 2 ? "Low probability of PE" : score <= 6 ? "Moderate probability of PE" : "High probability of PE")}
        />
      </div>
    </div>
  );
}

function BMICalc() {
  const [w, setW] = useState(""); const [h, setH] = useState("");
  const [r, setR] = useState<{ big: string; sub: string } | null>(null);
  const calc = () => {
    const wn = parseFloat(w), hn = parseFloat(h) / 100;
    if (!wn || !hn) return;
    const bmi = wn / (hn * hn);
    const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
    setR({ big: `${bmi.toFixed(1)} kg/m²`, sub: `Category: ${cat}` });
  };
  return (
    <Panel id="bmi-calculator" title="⚖️ BMI Calculator">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Weight (kg)"><input className={inputCls} type="number" placeholder="70" value={w} onChange={(e) => setW(e.target.value)} /></Field>
        <Field label="Height (cm)"><input className={inputCls} type="number" placeholder="175" value={h} onChange={(e) => setH(e.target.value)} /></Field>
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate BMI</Btn></div>
      {r && <Result big={r.big} sub={r.sub} />}
    </Panel>
  );
}

function BMRCalc() {
  const [sex, setSex] = useState("m"); const [age, setAge] = useState(""); const [w, setW] = useState(""); const [h, setH] = useState("");
  const [r, setR] = useState<string | null>(null);
  const calc = () => {
    const a = parseFloat(age), wn = parseFloat(w), hn = parseFloat(h);
    if (!a || !wn || !hn) return;
    const bmr = sex === "m" ? 10 * wn + 6.25 * hn - 5 * a + 5 : 10 * wn + 6.25 * hn - 5 * a - 161;
    setR(`${Math.round(bmr)} kcal/day`);
  };
  return (
    <Panel id="bmr-calculator" title="🔥 BMR Calculator (Mifflin-St Jeor)">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Field label="Sex"><select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value)}><option value="m">Male</option><option value="f">Female</option></select></Field>
        <Field label="Age"><input className={inputCls} type="number" placeholder="30" value={age} onChange={(e) => setAge(e.target.value)} /></Field>
        <Field label="Weight (kg)"><input className={inputCls} type="number" placeholder="70" value={w} onChange={(e) => setW(e.target.value)} /></Field>
        <Field label="Height (cm)"><input className={inputCls} type="number" placeholder="175" value={h} onChange={(e) => setH(e.target.value)} /></Field>
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate BMR</Btn></div>
      {r && <Result big={r} sub="Estimated calories burned at complete rest." />}
    </Panel>
  );
}

function BodyFatCalc() {
  const [sex, setSex] = useState("m"); const [h, setH] = useState(""); const [neck, setNeck] = useState(""); const [waist, setWaist] = useState(""); const [hip, setHip] = useState("");
  const [r, setR] = useState<string | null>(null);
  const calc = () => {
    const hn = parseFloat(h), n = parseFloat(neck), wa = parseFloat(waist), hp = parseFloat(hip || "0");
    if (!hn || !n || !wa) return;
    let bf: number;
    if (sex === "m") bf = 495 / (1.0324 - 0.19077 * Math.log10(wa - n) + 0.15456 * Math.log10(hn)) - 450;
    else { if (!hp) return; bf = 495 / (1.29579 - 0.35004 * Math.log10(wa + hp - n) + 0.221 * Math.log10(hn)) - 450; }
    setR(`${bf.toFixed(1)}%`);
  };
  return (
    <Panel id="body-fat-calculator" title="📈 Body Fat Calculator (U.S. Navy method)">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Field label="Sex"><select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value)}><option value="m">Male</option><option value="f">Female</option></select></Field>
        <Field label="Height (cm)"><input className={inputCls} type="number" placeholder="175" value={h} onChange={(e) => setH(e.target.value)} /></Field>
        <Field label="Neck (cm)"><input className={inputCls} type="number" placeholder="38" value={neck} onChange={(e) => setNeck(e.target.value)} /></Field>
        <Field label="Waist (cm)"><input className={inputCls} type="number" placeholder="85" value={waist} onChange={(e) => setWaist(e.target.value)} /></Field>
        {sex === "f" && <Field label="Hip (cm)"><input className={inputCls} type="number" placeholder="95" value={hip} onChange={(e) => setHip(e.target.value)} /></Field>}
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate Body Fat %</Btn></div>
      {r && <Result big={r} sub="Estimated body fat percentage." />}
    </Panel>
  );
}

function DueDateCalc() {
  const [lmp, setLmp] = useState(""); const [r, setR] = useState<string | null>(null);
  const calc = () => {
    if (!lmp) return;
    const d = new Date(lmp); d.setDate(d.getDate() + 280);
    setR(d.toDateString());
  };
  return (
    <Panel id="pregnancy-due-date" title="🤰 Pregnancy Due Date (Naegele's Rule)">
      <Field label="First day of last menstrual period"><input className={inputCls} type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} /></Field>
      <div className="mt-3"><Btn onClick={calc}>Calculate due date</Btn></div>
      {r && <Result big={r} sub="Estimated due date (LMP + 280 days)." />}
    </Panel>
  );
}

function GFRCalc() {
  const [sex, setSex] = useState("m"); const [age, setAge] = useState(""); const [cr, setCr] = useState("");
  const [r, setR] = useState<string | null>(null);
  const calc = () => {
    const a = parseFloat(age), c = parseFloat(cr);
    if (!a || !c) return;
    const kappa = sex === "f" ? 0.7 : 0.9, alpha = sex === "f" ? -0.241 : -0.302;
    const minCr = Math.min(c / kappa, 1), maxCr = Math.max(c / kappa, 1);
    let egfr = 142 * Math.pow(minCr, alpha) * Math.pow(maxCr, -1.2) * Math.pow(0.9938, a);
    if (sex === "f") egfr *= 1.012;
    const stage = egfr >= 90 ? "G1 (Normal)" : egfr >= 60 ? "G2 (Mild decrease)" : egfr >= 45 ? "G3a (Mild-moderate)" : egfr >= 30 ? "G3b (Moderate-severe)" : egfr >= 15 ? "G4 (Severe)" : "G5 (Kidney failure)";
    setR(`${egfr.toFixed(0)} mL/min/1.73m² — stage ${stage}`);
  };
  return (
    <Panel id="gfr-calculator" title="🧪 GFR Calculator (CKD-EPI, simplified)">
      <div className="grid grid-cols-3 gap-3">
        <Field label="Sex"><select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value)}><option value="m">Male</option><option value="f">Female</option></select></Field>
        <Field label="Age"><input className={inputCls} type="number" placeholder="45" value={age} onChange={(e) => setAge(e.target.value)} /></Field>
        <Field label="Serum Creatinine (mg/dL)"><input className={inputCls} type="number" step="0.01" placeholder="0.9" value={cr} onChange={(e) => setCr(e.target.value)} /></Field>
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate eGFR</Btn></div>
      {r && <Result big={r} />}
    </Panel>
  );
}

function CrClCalc() {
  const [sex, setSex] = useState("m"); const [age, setAge] = useState(""); const [w, setW] = useState(""); const [cr, setCr] = useState("");
  const [r, setR] = useState<string | null>(null);
  const calc = () => {
    const a = parseFloat(age), wn = parseFloat(w), c = parseFloat(cr);
    if (!a || !wn || !c) return;
    let crcl = ((140 - a) * wn) / (72 * c);
    if (sex === "f") crcl *= 0.85;
    setR(`${crcl.toFixed(0)} mL/min`);
  };
  return (
    <Panel id="creatinine-clearance" title="🧪 Creatinine Clearance (Cockcroft-Gault)">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Field label="Sex"><select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value)}><option value="m">Male</option><option value="f">Female</option></select></Field>
        <Field label="Age"><input className={inputCls} type="number" placeholder="45" value={age} onChange={(e) => setAge(e.target.value)} /></Field>
        <Field label="Weight (kg)"><input className={inputCls} type="number" placeholder="70" value={w} onChange={(e) => setW(e.target.value)} /></Field>
        <Field label="Serum Creatinine (mg/dL)"><input className={inputCls} type="number" step="0.01" placeholder="0.9" value={cr} onChange={(e) => setCr(e.target.value)} /></Field>
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate CrCl</Btn></div>
      {r && <Result big={r} />}
    </Panel>
  );
}

function ScoreCalc({ id, title, items, interpret }: { id: string; title: string; items: string[]; interpret: (score: number) => string }) {
  const [active, setActive] = useState<string[]>([]);
  const [r, setR] = useState<{ score: number; text: string } | null>(null);
  const toggle = (it: string) => setActive((p) => (p.includes(it) ? p.filter((x) => x !== it) : [...p, it]));
  const calc = () => {
    const score = active.reduce((s, it) => s + parseFloat(it.match(/\+(\d+(\.\d+)?)/)![1]), 0);
    setR({ score, text: interpret(score) });
  };
  return (
    <Panel id={id} title={title}>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => <Chip key={it} label={it} active={active.includes(it)} onClick={() => toggle(it)} />)}
      </div>
      <div className="mt-3"><Btn onClick={calc}>Calculate score</Btn></div>
      {r && <Result big={`Score: ${r.score}`} sub={r.text} />}
    </Panel>
  );
}
