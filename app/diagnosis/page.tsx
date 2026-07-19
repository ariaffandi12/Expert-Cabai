"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { symptoms, categoryIcons, Symptom } from "@/lib/data/symptoms";
import { SymptomInput } from "@/lib/engine/cfEngine";

type Category = "all" | Symptom["category"];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "Semua Gejala" },
  { key: "visual_buah", label: "Visual Buah" },
  { key: "visual_daun", label: "Visual Daun" },
  { key: "batang_akar", label: "Batang & Akar" },
  { key: "vektor", label: "Tanda Vektor" },
];

export default function DiagnosisPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [selectedSymptoms, setSelectedSymptoms] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(false);

  const filteredSymptoms = useMemo(
    () =>
      selectedCategory === "all"
        ? symptoms
        : symptoms.filter((s) => s.category === selectedCategory),
    [selectedCategory]
  );

  const getCategoryCount = (key: Category) => {
    if (key === "all") return symptoms.length;
    return symptoms.filter((s) => s.category === key).length;
  };

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.set(id, 0.8); // default CF_user = 0.8
      }
      return next;
    });
  };

  const updateCF = (id: string, value: number) => {
    setSelectedSymptoms((prev) => {
      const next = new Map(prev);
      next.set(id, value);
      return next;
    });
  };

  const handleDiagnose = async () => {
    if (selectedSymptoms.size === 0) return;
    setLoading(true);

    const payload: SymptomInput[] = Array.from(selectedSymptoms.entries()).map(
      ([id, cfUser]) => ({ id, cfUser })
    );

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: payload }),
      });
      const data = await res.json();
      sessionStorage.setItem("diagnosisResult", JSON.stringify(data));
      sessionStorage.setItem(
        "selectedSymptoms",
        JSON.stringify(
          payload.map((p) => ({
            ...p,
            name: symptoms.find((s) => s.id === p.id)?.name ?? p.id,
          }))
        )
      );
      router.push("/result");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const selectedCount = selectedSymptoms.size;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-600">🔬 Halaman Diagnosa</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Pilih Gejala Tanaman
          </h1>
          <p className="text-slate-500 max-w-2xl">
            Centang gejala yang Anda amati, lalu atur tingkat keyakinan Anda (CF) pada slider yang muncul atau klik tombol cepat di bawahnya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content: Symptoms */}
          <div className="lg:col-span-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                    selectedCategory === cat.key
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  {cat.key !== "all" && <span>{categoryIcons[cat.key]}</span>}
                  <span>{cat.label}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                    selectedCategory === cat.key ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  }`}>
                    {getCategoryCount(cat.key)}
                  </span>
                </button>
              ))}
            </div>

            {/* Symptoms Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSymptoms.map((symptom, i) => {
                const isSelected = selectedSymptoms.has(symptom.id);
                const cfValue = selectedSymptoms.get(symptom.id) ?? 0.8;

                return (
                  <div
                    key={symptom.id}
                    className={`bg-white rounded-xl border transition-all cursor-pointer animate-slide-up flex flex-col overflow-hidden ${
                      isSelected ? "border-emerald-500 ring-1 ring-emerald-500 shadow-sm" : "border-slate-200 hover:border-slate-300 shadow-sm"
                    }`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                    onClick={() => toggleSymptom(symptom.id)}
                  >
                    {/* Top Image if exists */}
                    {symptom.image && (
                      <div className="relative w-full h-40 bg-slate-100 border-b border-slate-100 overflow-hidden flex-shrink-0">
                        <Image
                          src={symptom.image}
                          alt={symptom.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                        {/* Overlay with ID badge & Category */}
                        <div className="absolute top-3 left-3 flex gap-1.5 z-10">
                          <span className="text-[10px] font-bold text-slate-800 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded shadow-xs uppercase tracking-wider">{symptom.id}</span>
                          <span className="text-[10px] font-semibold text-slate-800 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                            {categoryIcons[symptom.category]} {symptom.categoryLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Card Content container */}
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start gap-3">
                        {/* Custom Checkbox */}
                        <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors flex-shrink-0 ${
                          isSelected ? "bg-emerald-500 border-emerald-500" : "bg-slate-50 border-slate-300"
                        }`}>
                          {isSelected && (
                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          {/* If there's no image, render ID & Category badge inline */}
                          {!symptom.image && (
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded uppercase tracking-wider">{symptom.id}</span>
                              <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                                {categoryIcons[symptom.category]} {symptom.categoryLabel}
                              </span>
                            </div>
                          )}
                          <h4 className="font-semibold text-sm text-slate-900 mb-1 leading-snug">{symptom.name}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{symptom.description}</p>
                        </div>
                      </div>

                      {/* CF Slider & Quick Presets */}
                      {isSelected && (
                        <div
                          className="mt-4 pt-4 border-t border-slate-100 animate-fade-in"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="text-slate-500 font-medium">Tingkat Keyakinan</span>
                            <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{cfValue.toFixed(1)}</span>
                          </div>
                          <input
                            type="range"
                            min={0.1}
                            max={1.0}
                            step={0.1}
                            value={cfValue}
                            onChange={(e) => updateCF(symptom.id, parseFloat(e.target.value))}
                            className="w-full mb-2"
                          />
                          <div className="flex justify-between text-[10px] font-medium text-slate-400 mb-3">
                            <span>Ragu (0.1)</span>
                            <span>Cukup (0.5)</span>
                            <span>Yakin (1.0)</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              { label: "Ragu", val: 0.2 },
                              { label: "Sedang", val: 0.5 },
                              { label: "Yakin", val: 0.8 },
                              { label: "Sangat Yakin", val: 1.0 },
                            ].map((preset) => (
                              <button
                                key={preset.val}
                                type="button"
                                onClick={() => updateCF(symptom.id, preset.val)}
                                className={`text-[11px] px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                                  Math.abs(cfValue - preset.val) < 0.05
                                    ? "bg-emerald-600 text-white font-semibold shadow-xs"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                              >
                                {preset.label} ({preset.val})
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <div className="card-modern p-6 bg-white">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-4">
                  <span>📋</span> Ringkasan Diagnosis
                </h3>

                {selectedCount === 0 ? (
                  <div className="text-center py-10 px-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">🔍</div>
                    <p className="text-sm font-medium text-slate-600 mb-1">Belum ada gejala dipilih</p>
                    <p className="text-xs text-slate-400">Silakan pilih gejala di area sebelah kiri.</p>
                  </div>
                ) : (
                  <div className="space-y-2 mb-6 max-h-72 overflow-y-auto pr-2">
                    {Array.from(selectedSymptoms.entries()).map(([id, cf]) => {
                      const sym = symptoms.find((s) => s.id === id);
                      return (
                        <div key={id} className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{id}</p>
                            <p className="text-xs font-medium text-slate-700 truncate">{sym?.name}</p>
                          </div>
                          <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded">CF {cf.toFixed(1)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center justify-between text-sm font-medium text-slate-600 bg-slate-50 p-3 rounded-lg mb-6 border border-slate-100">
                  <span>Total Gejala</span>
                  <span className="text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">{selectedCount}</span>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleDiagnose}
                    disabled={selectedCount === 0 || loading}
                    className="btn-primary w-full py-2.5 shadow-sm"
                  >
                    {loading ? "Menganalisis..." : "Diagnosa Sekarang"}
                  </button>
                  <button
                    onClick={() => setSelectedSymptoms(new Map())}
                    disabled={selectedCount === 0}
                    className="btn-outline w-full py-2.5 text-xs text-slate-500 hover:text-slate-900 disabled:opacity-50"
                  >
                    Reset Pilihan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
