"use client";

import { useState } from "react";
import { MapPin, ChevronRight, Shield, Heart } from "lucide-react";
import { getCountryName, getEmergencyNumber } from "@/lib/i18n";

interface WelcomeScreenProps {
  detectedCountry: string;
  onComplete: (country: string) => void;
}

export function WelcomeScreen({
  detectedCountry,
  onComplete,
}: WelcomeScreenProps) {
  const [step, setStep] = useState<"detected" | "region">("detected");
  const [selectedCountry, setSelectedCountry] = useState(detectedCountry);

  if (step === "region") {
    const countries = [
      "US", "CA", "GB", "AU", "NZ", "IT", "DE", "FR", "ES", "PT", "NL", "PL",
      "IN", "CN", "JP", "KR", "BR", "MX", "AR", "CO", "ZA", "NG", "KE", "TZ",
      "EG", "MA", "TR", "RU", "SA", "AE", "PK", "BD", "VN", "TH", "PH", "ID", "MY",
    ];
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">
          {"Change region"}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg w-full max-h-[60vh] overflow-y-auto">
          {countries.map((code) => (
            <button
              key={code}
              onClick={() => {
                setSelectedCountry(code);
                setStep("detected");
              }}
              className={`p-3 rounded-2xl border-2 text-center font-medium transition-all text-sm ${
                selectedCountry === code
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200"
              }`}
            >
              {getCountryName(code)}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Main detected screen
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-200">
          <Heart size={36} className="text-white" />
        </div>

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          {"Welcome"}
        </h1>
        <p className="text-lg text-slate-500 mb-10">
          {"Your medical assistant, ready to help."}
        </p>

        {/* Detection card */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 mb-8">
          <p className="text-sm text-slate-500 mb-4 font-medium">
            {"We detected:"}
          </p>

          <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
            <MapPin size={22} className="text-blue-500" />
            <span className="text-lg font-semibold text-slate-800">
              {getCountryName(selectedCountry)}
            </span>
            <span className="text-sm text-slate-400 ml-auto">
              {"Call"}: {getEmergencyNumber(selectedCountry)}
            </span>
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={() => onComplete(selectedCountry)}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mb-4"
        >
          {"Continue"}
          <ChevronRight size={20} />
        </button>

        {/* Change buttons */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setStep("region")}
            className="text-sm text-blue-600 font-medium hover:underline"
          >
            {"Change region"}
          </button>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-4 mt-10 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Shield size={14} className="text-emerald-500" />
            {"Private"}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Shield size={14} className="text-emerald-500" />
            {"No sign-up"}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Shield size={14} className="text-emerald-500" />
            {"Free"}
          </div>
        </div>
      </div>
    </div>
  );
}
