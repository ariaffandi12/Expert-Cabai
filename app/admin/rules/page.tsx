import Link from "next/link";
import { rules } from "@/lib/data/rules";
import { symptoms } from "@/lib/data/symptoms";
import { diseases } from "@/lib/data/diseases";

export default function AdminRulesPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 animate-slide-up">
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            ← Dashboard Admin
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Aturan CF (Rules)</h1>
          <p className="text-slate-500 mt-1">Total {rules.length} aturan IF-THEN dengan bobot Certainty Factor pakar</p>
        </div>

        <div className="card-modern bg-white overflow-hidden animate-slide-up">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <p className="text-xs text-slate-500 font-mono font-medium">Formula: CF_rule = CF_user × CF_pakar | CF_combined = CF1 + CF2 × (1 - CF1)</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-white border-b border-slate-100">
                <tr>
                  <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">ID</th>
                  <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Gejala (IF)</th>
                  <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Penyakit (THEN)</th>
                  <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">CF Pakar</th>
                  <th className="py-3 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Visualisasi Bobot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {rules.map((rule) => {
                  const symptom = symptoms.find((s) => s.id === rule.symptomId);
                  const disease = diseases.find((d) => d.id === rule.diseaseId);
                  return (
                    <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-6 font-mono text-xs font-bold text-slate-500">{rule.id}</td>
                      <td className="py-3 px-6">
                        <p className="font-semibold text-slate-800">{symptom?.name}</p>
                        <p className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">{rule.symptomId}</p>
                      </td>
                      <td className="py-3 px-6">
                        <span className="badge text-xs" style={{ background: `${disease?.color ?? "#666"}15`, color: disease?.color ?? "#666", borderColor: `${disease?.color ?? "#666"}33` }}>
                          {rule.diseaseName}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <span className="inline-block px-2 py-1 rounded bg-slate-100 font-bold text-emerald-600 text-xs border border-slate-200">
                          {rule.cfPakar.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        <div className="flex items-center justify-center">
                          <div className="w-24 h-1.5 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${rule.cfPakar * 100}%` }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
