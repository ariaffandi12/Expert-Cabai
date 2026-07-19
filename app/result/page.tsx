"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { DiagnosisResult } from "@/lib/engine/cfEngine";
import { diseases } from "@/lib/data/diseases";

interface StoredSymptom {
  id: string;
  cfUser: number;
  name: string;
}

const confidenceColors: Record<string, string> = {
  "Sangat Tinggi": "#16a34a",
  "Tinggi": "#10b981",
  "Sedang": "#eab308",
  "Rendah": "#ef4444",
  "Tidak Terdeteksi": "#94a3b8",
};

const confidenceBg: Record<string, string> = {
  "Sangat Tinggi": "#dcfce7",
  "Tinggi": "#d1fae5",
  "Sedang": "#fef08a",
  "Rendah": "#fee2e2",
  "Tidak Terdeteksi": "#f1f5f9",
};

export default function ResultPage() {
  const router = useRouter();
  const [results, setResults] = useState<DiagnosisResult[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<StoredSymptom[]>([]);
  const [activeTab, setActiveTab] = useState<"hasil" | "perhitungan" | "rekomendasi">("hasil");
  const [timestamp, setTimestamp] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("diagnosisResult");
    const syms = sessionStorage.getItem("selectedSymptoms");
    if (!raw) { router.push("/diagnosis"); return; }

    const data = JSON.parse(raw);
    setResults(data.results ?? []);
    setSelectedSymptoms(syms ? JSON.parse(syms) : []);
    setTimestamp(data.timestamp ? new Date(data.timestamp).toLocaleString("id-ID") : "");
  }, [router]);

  const primary = results[0];
  const primaryDisease = primary ? diseases.find((d) => d.id === primary.diseaseId) : null;

  if (!primary && results.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-20">
        <div className="text-center card-modern p-12 max-w-md mx-4">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Tidak Ada Penyakit Terdeteksi</h2>
          <p className="text-slate-500 mb-6 text-sm">
            Gejala yang dipilih tidak cocok dengan aturan penyakit yang ada. Coba pilih gejala yang berbeda.
          </p>
          <Link href="/diagnosis" className="btn-primary">Diagnosa Ulang</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Printable Report Header */}
        <div className="print-only mb-6 border-b-2 border-slate-800 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900">CABAI EXPERT — LAPORAN DIAGNOSIS</h2>
              <p className="text-xs text-slate-600">Sistem Pakar Identifikasi Penyakit Tanaman Cabai (Certainty Factor & Forward Chaining)</p>
            </div>
            <div className="text-right text-xs text-slate-600">
              <p><strong>Waktu Diagnosa:</strong> {timestamp || new Date().toLocaleString("id-ID")}</p>
              <p><strong>Tim Pengembang:</strong> Kelompok 10 IF46A</p>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8 animate-slide-up no-print">
          <Link href="/diagnosis" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            ← Kembali
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Hasil Diagnosis</h1>
              {timestamp && <p className="text-xs font-medium text-slate-400 mt-1">🕐 {timestamp}</p>}
            </div>
            <div className="flex gap-2">
              <Link href="/diagnosis" className="btn-outline">Diagnosa Ulang</Link>
              <button onClick={() => window.print()} className="btn-outline">🖨️ Cetak</button>
            </div>
          </div>
        </div>

        {/* Primary Result Card */}
        {primary && primaryDisease && (
          <div className="card-modern bg-white p-6 md:p-8 mb-8 animate-slide-up relative overflow-hidden flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full opacity-[0.03]" style={{ background: primary.color }} />
            
            {/* Disease Image */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-md">
              <Image 
                src={primaryDisease.image} 
                alt={primary.diseaseName}
                fill
                sizes="(max-width: 640px) 192px, 224px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <span className="text-[10px] font-bold text-white bg-black/40 backdrop-blur px-2 py-1 rounded-full border border-white/20 uppercase tracking-wider">
                  Diagnosis Utama
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 relative z-10 flex-1">
              {/* CF Gauge */}
              <div className="flex-shrink-0 text-center">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke={primary.color} strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${primary.percentage * 2.639} ${263.9}`}
                      style={{ transition: "stroke-dasharray 1s ease-out" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-slate-900 tracking-tight">{primary.percentage}%</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">CF Score</span>
                  </div>
                </div>
                <div
                  className="mt-4 text-xs font-bold px-3 py-1 rounded-full border inline-block shadow-sm"
                  style={{ background: confidenceBg[primary.confidence], color: confidenceColors[primary.confidence], borderColor: `${confidenceColors[primary.confidence]}33` }}
                >
                  {primary.confidence}
                </div>
              </div>

              {/* Disease Info */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-1">{primary.diseaseName}</h2>
                <p className="text-sm font-medium text-slate-500 italic mb-5">{primary.scientificName}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <span className="badge badge-green">🦠 {primary.matchedRules.length} aturan cocok</span>
                  <span className="badge bg-slate-100 text-slate-700">📊 CF: {primary.cfFinal.toFixed(4)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Results (if any) */}
        {results.length > 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 animate-slide-up delay-100">
            {results.slice(1).map((r) => {
              const d = diseases.find((dx) => dx.id === r.diseaseId);
              return (
                <div key={r.diseaseId} className="card-modern p-4 flex items-center gap-4 bg-white relative overflow-hidden">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200">
                     {d && <Image src={d.image} alt={d.name} fill sizes="64px" className="object-cover" />}
                     <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                       <span className="text-sm font-black text-white">{r.percentage}%</span>
                     </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate">{r.diseaseName}</p>
                    <p className="text-xs text-slate-500 italic mb-1 truncate">{r.scientificName}</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block" style={{ background: confidenceBg[r.confidence], color: confidenceColors[r.confidence] }}>{r.confidence}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tabs Content */}
        <div className="card-modern overflow-hidden bg-white animate-slide-up delay-200">
          <div className="flex border-b border-slate-200 bg-slate-50/50">
            {(["hasil", "perhitungan", "rekomendasi"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3.5 text-sm font-semibold capitalize transition-colors ${
                  activeTab === tab ? "text-emerald-600 bg-white border-b-2 border-emerald-500" : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                }`}
              >
                {tab === "hasil" ? "Gejala" : tab === "perhitungan" ? "Perhitungan CF" : "Rekomendasi"}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8">
            {/* Tab: Gejala */}
            {activeTab === "hasil" && (
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-4">
                  Gejala yang Anda Laporkan ({selectedSymptoms.length})
                </h3>
                <div className="space-y-2">
                  {selectedSymptoms.map((s) => (
                    <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50 gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-400 bg-white px-2 py-1 rounded shadow-sm border border-slate-100">{s.id}</span>
                        <span className="text-sm font-medium text-slate-700">{s.name}</span>
                      </div>
                      <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm self-start sm:self-auto">
                        <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${s.cfUser * 100}%` }} />
                        </div>
                        <span className="text-xs font-bold text-emerald-600 w-6 text-right">{s.cfUser.toFixed(1)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Perhitungan */}
            {activeTab === "perhitungan" && (
              <div className="space-y-8">
                {results.map((r) => (
                  <div key={r.diseaseId}>
                    <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: r.color }} />
                      {r.diseaseName}
                    </h3>
                    <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-bold tracking-wider border-b border-slate-200">
                            <tr>
                              <th className="py-3 px-4">Aturan</th>
                              <th className="py-3 px-4">Gejala</th>
                              <th className="py-3 px-4 text-center">CF_user</th>
                              <th className="py-3 px-4 text-center">CF_pakar</th>
                              <th className="py-3 px-4 text-center">CF_rule</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {r.matchedRules.map((rule) => (
                              <tr key={rule.ruleId} className="hover:bg-slate-50 transition-colors">
                                <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{rule.ruleId}</td>
                                <td className="py-2.5 px-4 text-slate-700 font-medium text-xs">{rule.symptomName}</td>
                                <td className="py-2.5 px-4 text-center text-blue-600 font-medium text-xs">{rule.cfUser.toFixed(1)}</td>
                                <td className="py-2.5 px-4 text-center text-amber-600 font-medium text-xs">{rule.cfPakar.toFixed(1)}</td>
                                <td className="py-2.5 px-4 text-center font-bold text-emerald-600 text-xs">{rule.cfRule.toFixed(4)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">CF Final (Sekuensial):</span>
                      <span className="font-bold text-slate-900 bg-white px-2 py-1 rounded shadow-sm border border-slate-200">{r.cfFinal.toFixed(4)} <span className="text-emerald-600">({r.percentage}%)</span></span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab: Rekomendasi */}
            {activeTab === "rekomendasi" && primary && (
              <div>
                <div className="p-5 rounded-xl border border-red-100 bg-red-50/50 mb-6">
                  <h3 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                    <span>⚠️</span> Penanganan Segera
                  </h3>
                  <p className="text-sm text-red-800/80 leading-relaxed font-medium">{primary.recommendation}</p>
                </div>
                <div className="text-center">
                  <Link href={`/diseases/${primary.diseaseId}`} className="btn-primary shadow-md hover:shadow-lg">
                    Lihat Detail & Pencegahan
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
