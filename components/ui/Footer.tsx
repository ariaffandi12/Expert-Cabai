import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg bg-emerald-100 text-emerald-600">
                🌶️
              </div>
              <span className="font-bold text-lg text-slate-900 tracking-tight">
                Cabai<span className="text-emerald-600">Expert</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Sistem pakar diagnosis penyakit tanaman cabai berbasis Certainty Factor (CF) dan Forward Chaining.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Navigasi</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Beranda" },
                { href: "/diagnosis", label: "Mulai Diagnosa" },
                { href: "/diseases", label: "Ensiklopedia Penyakit" },
                { href: "/about", label: "Tentang Sistem" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Informasi Aplikasi</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>Diagnosa Cepat & Akurat Real-Time</li>
              <li>Metode Certainty Factor (CF) & Pakar</li>
              <li>Deteksi 3 Penyakit & 15 Gejala Kritis</li>
              <li>Rekomendasi Penanganan & Pencegahan</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            © 2025 CabaiExpert — Sistem Pakar Identifikasi Penyakit Tanaman Cabai.
          </p>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <span>Dibangun dengan</span>
            <span className="text-red-500">♥</span>
            <span>menggunakan Next.js + Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
