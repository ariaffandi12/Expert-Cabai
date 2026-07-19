import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang CabaiExpert — Sistem Pakar Penyakit Tanaman Cabai",
  description: "Tentang sistem pakar berbasis Certainty Factor dan Forward Chaining untuk diagnosis penyakit tanaman cabai.",
};

const teamMembers = [
  { name: "BAYU NURCAHYO", nim: "3012310007" },
  { name: "MUHAMMAD ARI AFFANDI", nim: "3012310021" },
  { name: "MUHAMMAD RIF'AT SYAUQY", nim: "3012310025" },
];

const methods = [
  {
    title: "Certainty Factor (CF)",
    icon: "📊",
    description: "Metode yang dikembangkan oleh Shortliffe & Buchanan pada sistem pakar medis MYCIN. CF mengukur tingkat kepercayaan suatu hipotesis berdasarkan bukti yang ada.",
    formula: "CF(H,E) = MB(H,E) - MD(H,E)",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200"
  },
  {
    title: "Forward Chaining",
    icon: "⛓️",
    description: "Strategi inferensi data-driven yang dimulai dari fakta (gejala yang diamati) menuju kesimpulan (penyakit). Semua aturan yang cocok dengan gejala input akan diaktifkan.",
    formula: "IF gejala THEN penyakit (CF)",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200"
  },
  {
    title: "Kombinasi CF Sekuensial",
    icon: "🔢",
    description: "Jika terdapat lebih dari satu aturan yang cocok untuk satu penyakit, nilai CF dikombinasikan secara sekuensial menggunakan formula standar.",
    formula: "CF = CF1 + CF2 × (1 - CF1)",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200"
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-600">ℹ️ Tentang Sistem</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Tentang CabaiExpert</h1>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
            Sistem pakar diagnosis penyakit tanaman cabai yang dikembangkan sebagai proyek Tugas Akhir
            mata kuliah Kecerdasan Buatan semester 6.
          </p>
        </div>

        {/* Latar Belakang */}
        <div className="card-modern bg-white p-8 mb-8 animate-slide-up delay-100">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="p-1.5 bg-slate-50 rounded-md">🌶️</span> Latar Belakang
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Tanaman cabai merupakan komoditas pertanian strategis di Indonesia dengan nilai ekonomi tinggi.
            Namun, petani sering menghadapi kerugian akibat keterlambatan atau kesalahan identifikasi penyakit
            pada tanaman mereka.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Sistem ini hadir untuk membantu petani cabai dan Penyuluh Pertanian Lapangan (PPL) di Indonesia,
            khususnya di Jawa Timur, dalam mendiagnosis 3 penyakit cabai utama (Antraknosa, Layu Fusarium,
            dan Virus Kuning) secara mandiri dan akurat menggunakan teknologi kecerdasan buatan.
          </p>
        </div>

        {/* Metode AI */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 animate-slide-up delay-200">
            🧠 Metode Kecerdasan Buatan
          </h2>
          <div className="space-y-4">
            {methods.map((m, i) => (
              <div key={i} className="card-modern bg-white p-6 animate-slide-up" style={{ animationDelay: `${(i + 3) * 0.1}s` }}>
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className={`p-3 rounded-xl text-2xl ${m.bg}`}>{m.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 mb-2">{m.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{m.description}</p>
                    <code className={`text-xs px-3 py-1.5 rounded-md font-bold font-mono border ${m.bg} ${m.color} ${m.border}`}>
                      {m.formula}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spesifikasi Teknis */}
        <div className="card-modern bg-white p-8 mb-8 animate-slide-up delay-300">
          <h2 className="text-xl font-bold text-slate-900 mb-6">⚙️ Spesifikasi Sistem</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: "Penyakit", value: "3", icon: "🦠" },
              { label: "Gejala", value: "15+", icon: "🔍" },
              { label: "Aturan CF", value: "17", icon: "📋" },
              { label: "Kategori", value: "4", icon: "📁" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-3xl font-black text-slate-900 mb-1">{s.value}</div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tim */}
        <div className="card-modern bg-white p-8 mb-12 animate-slide-up delay-400">
          <h2 className="text-xl font-bold text-slate-900 mb-6">👥 Tim Pengembang</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg bg-emerald-100 text-emerald-700 flex-shrink-0">
                  {member.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 leading-snug">{member.name}</p>
                  <p className="text-xs font-semibold text-emerald-600 my-0.5">NIM: {member.nim}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-xl text-sm font-medium text-slate-600 bg-emerald-50 border border-emerald-100 text-center">
            📚 Kelompok 10 · IF46A · Kecerdasan Buatan · Semester 6
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-slide-up delay-500">
          <Link href="/diagnosis" className="btn-primary py-4 px-10 text-base shadow-sm hover:shadow-md">
            Coba Sistem Diagnosa
          </Link>
        </div>
      </div>
    </div>
  );
}
