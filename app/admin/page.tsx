import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard — CabaiExpert",
};

const adminMenus = [
  { href: "/admin/knowledge", icon: "🦠", title: "Basis Pengetahuan", desc: "Kelola data penyakit cabai", color: "text-red-600", bg: "bg-red-50" },
  { href: "/admin/symptoms", icon: "🔍", title: "Data Gejala", desc: "Kelola daftar gejala (15+)", color: "text-emerald-600", bg: "bg-emerald-50" },
  { href: "/admin/rules", icon: "📋", title: "Aturan CF", desc: "Kelola bobot CF_pakar per aturan", color: "text-blue-600", bg: "bg-blue-50" },
  { href: "/admin/history", icon: "📊", title: "Riwayat Diagnosa", desc: "Lihat log semua diagnosa", color: "text-amber-600", bg: "bg-amber-50" },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-600">🔐 Panel Admin</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500">Kelola basis pengetahuan sistem pakar CabaiExpert.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Penyakit", value: "3", icon: "🦠" },
            { label: "Gejala", value: "15", icon: "🔍" },
            { label: "Aturan CF", value: "17", icon: "📋" },
            { label: "Diagnosa", value: "—", icon: "📊" },
          ].map((s, i) => (
            <div key={s.label} className="card-modern bg-white p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="text-3xl font-black text-slate-900 mb-1 tracking-tight">{s.value}</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {adminMenus.map((menu, i) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="card-hover p-8 group animate-slide-up bg-white"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm ${menu.bg} ${menu.color}`}
              >
                {menu.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{menu.title}</h3>
              <p className="text-sm font-medium text-slate-500 mb-6">{menu.desc}</p>
              <div className={`inline-flex items-center gap-1 text-sm font-bold transition-all group-hover:gap-2 ${menu.color}`}>
                Buka <span>→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
