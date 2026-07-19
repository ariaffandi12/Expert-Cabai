import Link from "next/link";
import { symptoms, categoryIcons, categoryColors } from "@/lib/data/symptoms";

export default function AdminSymptomsPage() {
  const categories = [...new Set(symptoms.map((s) => s.category))];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 animate-slide-up">
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            ← Dashboard Admin
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Data Gejala</h1>
          <p className="text-slate-500 mt-1">Total {symptoms.length} gejala terdaftar dalam basis pengetahuan</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => {
            const catSymptoms = symptoms.filter((s) => s.category === cat);
            return (
              <div key={cat} className="card-modern bg-white overflow-hidden mb-2 animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-lg">
                    {categoryIcons[cat]}
                  </div>
                  <h2 className="font-bold text-slate-900">{catSymptoms[0]?.categoryLabel}</h2>
                  <span className="ml-auto badge badge-green">{catSymptoms.length} gejala</span>
                </div>
                <div className="divide-y divide-slate-50">
                  {catSymptoms.map((s) => (
                    <div key={s.id} className="p-4 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                      <span className="font-mono text-xs font-bold text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded uppercase tracking-wider flex-shrink-0 mt-0.5">
                        {s.id}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-800 mb-1">{s.name}</p>
                        <p className="text-xs text-slate-500 leading-relaxed">{s.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
