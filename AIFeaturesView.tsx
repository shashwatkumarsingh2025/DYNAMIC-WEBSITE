"use client";

import { useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { PageHeader, Panel, Disclaimer, ResultBox, Btn, Field, inputCls, Badge } from "./ref/RefUI";

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

function useSpeechToText() {
  const [heard, setHeard] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const start = () => {
    const SR = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
    if (!SR) { setStatus("Speech recognition isn't supported in this browser."); return; }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    setStatus("Listening…");
    rec.onresult = (e: any) => setHeard(e.results[0][0].transcript);
    rec.onerror = () => setStatus("Couldn't access the microphone (permission denied or unsupported).");
    rec.start();
  };
  return { heard, status, start };
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) { alert("Speech synthesis not supported in this browser."); return; }
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

export function AIFeaturesView() {
  const voice = useSpeechToText();
  const voice2 = useSpeechToText();
  const [lang, setLang] = useState("en");
  const langMap: Record<string, string> = {
    en: "Welcome to Dr. Shashwat Medical Portal.",
    hi: "डॉ. शश्वत मेडिकल पोर्टल में आपका स्वागत है।",
    es: "Bienvenido al Portal Médico Dr. Shashwat.",
    fr: "Bienvenue sur le Portail Médical Dr. Shashwat.",
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <PageHeader eyebrow="AI Features" title="Multimodal AI Capabilities" desc="Browser-native demos where possible; heavier features are marked as integration points for a backend AI service." />

        <Panel id="voice-chat" title="🎙️ Voice Chat">
          <p className="text-xs text-slate-500 mb-3">Uses your browser's built-in speech recognition and synthesis — no server required.</p>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={voice.start}><Mic size={14} /> Start speaking</Btn>
            <Btn variant="ghost" onClick={() => speak("This is a demo of text to speech for the medical portal.")}><Volume2 size={14} /> Test text-to-speech</Btn>
          </div>
          {(voice.heard || voice.status) && <ResultBox>{voice.heard ? <><strong>Heard:</strong> {voice.heard}</> : voice.status}</ResultBox>}
        </Panel>

        <Panel id="speech-to-text" title="🎤 Speech-to-Text">
          <p className="text-xs text-slate-500 mb-3">Click below and speak; your browser converts speech to text live.</p>
          <Btn onClick={voice2.start}>Start transcription</Btn>
          {(voice2.heard || voice2.status) && <ResultBox>{voice2.heard ? <><strong>Heard:</strong> {voice2.heard}</> : voice2.status}</ResultBox>}
        </Panel>

        <PlaceholderUpload id="medical-image-analysis" title="📷 Medical Image Analysis" accept="image/*" msg="Image received. Connect an imaging AI model/API here to run analysis." />
        <PlaceholderUpload id="pdf-report-summary" title="📄 PDF Report Summary" accept="application/pdf" msg="PDF received. Connect a document AI/LLM summarization service here." />
        <PlaceholderUpload id="ocr-for-prescriptions" title="🔍 OCR for Prescriptions" accept="image/*" msg="Image received. Connect an OCR engine (e.g. Tesseract.js or a cloud OCR API) here." />

        <Panel id="multi-language-support" title="🌐 Multi-language Support">
          <Field label="Interface language (demo strings)">
            <select className={inputCls} value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">English</option><option value="hi">हिंदी</option><option value="es">Español</option><option value="fr">Français</option>
            </select>
          </Field>
          <ResultBox>{langMap[lang]}</ResultBox>
        </Panel>
      </div>
    </div>
  );
}

function PlaceholderUpload({ id, title, accept, msg }: { id: string; title: string; accept: string; msg: string }) {
  const [shown, setShown] = useState(false);
  return (
    <Panel id={id} title={<>{title} <Badge tone="amber">placeholder</Badge></>}>
      <Field label="Upload file">
        <input className={inputCls} type="file" accept={accept} onChange={() => setShown(true)} />
      </Field>
      {shown && <ResultBox>{msg}<Disclaimer text="This is a UI placeholder — no file is uploaded or processed anywhere." /></ResultBox>}
    </Panel>
  );
}
