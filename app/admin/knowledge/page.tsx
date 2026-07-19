import Link from "next/link";
import { diseases } from "@/lib/data/diseases";
import { rules } from "@/lib/data/rules";
import { symptoms } from "@/lib/data/symptoms";

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              ← Dashboard Admin
            </Link>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Basis Pengetahuan</h1>
            <p className="text-slate-500 mt-1">Pemetaan penyakit beserta gejalanya</p>
          </div>
        </div>

        <div className="space-y-8">
          {diseases.map((disease) => {
            const diseaseRules = rules.filter((r) => r.diseaseId === disease.id);
            return (
              <div key={disease.id} className="card-modern bg-white overflow-hidden animate-slide-up">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4 bg-slate-50">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm bg-white border border-slate-100">
                    {disease.id === "P01" ? "🍎" : disease.id === "P02" ? "🌿" : "🟡"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">{disease.id}</span>
                      <h2 className="text-lg font-bold text-slate-900">{disease.name}</h2>
                    </div>
                    <p className="text-xs font-medium text-slate-500 italic">{disease.scientificName}</p>
                  </div>
                  <div className="sm:ml-auto badge badge-green font-bold text-xs self-start sm:self-auto">
                    {diseaseRules.length} aturan terhubung
                  </div>
                </div>

                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">ID Aturan</th>
                        <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Gejala</th>
                        <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">CF Pakar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {diseaseRules.map((rule) => {
                        const symptom = symptoms.find((s) => s.id === rule.symptomId);
                        return (
                          <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3 px-6 font-mono text-xs font-bold text-slate-500">{rule.id}</td>
                            <td className="py-3 px-6">
                              <p className="font-semibold text-slate-800">{symptom?.name}</p>
                              <p className="font-mono text-xs text-slate-400">{rule.symptomId}</p>
                            </td>
                            <td className="py-3 px-6 text-right">
                              <span className="inline-block px-2 py-1 rounded bg-slate-100 font-bold text-emerald-600 text-xs">
                                {rule.cfPakar.toFixed(1)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
