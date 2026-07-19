import Link from "next/link";

export default function AdminHistoryPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 animate-slide-up">
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            ← Dashboard Admin
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Riwayat Diagnosa</h1>
          <p className="text-slate-500 mt-1">Log semua sesi diagnosa yang telah dilakukan</p>
        </div>

        <div className="card-modern bg-white p-16 text-center animate-slide-up delay-100">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border border-slate-100">
            📊
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Fitur Riwayat</h2>
          <p className="text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
            Riwayat diagnosa akan tersimpan di sini setelah pengguna melakukan diagnosa.
            Data disimpan secara lokal di browser.
          </p>
          <Link href="/diagnosis" className="btn-primary px-8 py-3 shadow-sm">
            Coba Diagnosa Pertama
          </Link>
        </div>
      </div>
    </div>
  );
}
