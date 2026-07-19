import Link from "next/link";
import { diseases } from "@/lib/data/diseases";

import Image from "next/image";

const stats = [
  { value: "15+", label: "Gejala Dianalisis", icon: "🔍" },
  { value: "3", label: "Penyakit Teridentifikasi", icon: "🦠" },
  { value: "CF", label: "Certainty Factor", icon: "📊" },
  { value: "AI", label: "Kecerdasan Buatan", icon: "🧠" },
];

const steps = [
  {
    number: "01",
    title: "Pilih Gejala",
    description: "Pilih gejala yang Anda amati pada tanaman cabai dari daftar 15+ gejala yang tersedia.",
    icon: "🔍",
    bg: "bg-emerald-50",
    text: "text-emerald-600"
  },
  {
    number: "02",
    title: "Atur Keyakinan",
    description: "Tentukan tingkat keyakinan Anda terhadap setiap gejala dengan slider CF (0.1 – 1.0).",
    icon: "🎚️",
    bg: "bg-blue-50",
    text: "text-blue-600"
  },
  {
    number: "03",
    title: "Lihat Hasil",
    description: "Sistem AI menghitung probabilitas penyakit dan memberikan rekomendasi penanganan.",
    icon: "📋",
    bg: "bg-red-50",
    text: "text-red-600"
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden py-24 md:py-36 border-b border-slate-800">
        {/* Background Image of Chili Field */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kebun_cabai.png"
            alt="Kebun Cabai"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 animate-pulse-slow"
          />
          {/* Gradient Overlay for high text readability & premium aesthetics */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-slate-950/75 to-slate-950/95 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 bg-white/10 border border-white/20 backdrop-blur-md shadow-lg animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-300 tracking-wide">Sistem Pakar Diagnosa AI · CabaiExpert</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-white tracking-tight leading-tight animate-fade-in delay-100 drop-shadow-md">
              Diagnosis Penyakit <br className="hidden sm:block" />
              <span className="text-emerald-400">Tanaman Cabai</span> Cerdas
            </h1>

            <p className="text-lg text-slate-200 mb-10 animate-fade-in delay-200 leading-relaxed font-medium max-w-2xl mx-auto drop-shadow">
              Gunakan teknologi <span className="text-white font-bold">Certainty Factor (CF)</span> dan{" "}
              <span className="text-white font-bold">Forward Chaining</span> untuk
              mengidentifikasi penyakit tanaman cabai secara akurat dan cepat dari kebun Anda.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-300">
              <Link href="/diagnosis" className="btn-primary w-full sm:w-auto px-8 py-4 text-base shadow-xl hover:shadow-emerald-500/30 transition-all font-bold">
                Mulai Diagnosa Sekarang
              </Link>
              <Link href="/diseases" className="w-full sm:w-auto px-8 py-4 text-base font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all shadow-lg text-center">
                Pelajari Penyakit Cabai
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-slate-100">
            {stats.map((stat, i) => (
              <div key={i} className="text-center px-4 py-2 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-extrabold text-slate-900 mb-1 tracking-tight">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disease Cards ── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Penyakit Yang Dapat Dideteksi</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Sistem ini mampu mengidentifikasi 3 penyakit utama yang paling sering menyerang tanaman cabai di Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {diseases.map((disease, i) => (
              <Link
                key={disease.id}
                href={`/diseases/${disease.id}`}
                className="card-hover overflow-hidden group animate-fade-in flex flex-col"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative h-48 w-full bg-slate-100">
                  <Image 
                    src={disease.image} 
                    alt={disease.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="badge font-bold uppercase tracking-wider text-[10px] bg-white/20 text-white backdrop-blur-md border-white/30">
                      {disease.id}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">{disease.name}</h3>
                  <p className="text-sm font-medium text-slate-400 italic mb-4">{disease.scientificName}</p>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-6 flex-1">{disease.description}</p>
                  <div className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 group-hover:gap-2 transition-all mt-auto">
                    Lihat Detail <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Cara Kerja Sistem</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              3 langkah mudah untuk mendapatkan diagnosis penyakit tanaman cabai yang akurat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-[16.66%] right-[16.66%] h-0.5 bg-slate-100 -translate-y-1/2 z-0" />

            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm ${step.bg} ${step.text} border border-white`}>
                  {step.icon}
                </div>
                <div className="text-sm font-bold text-slate-300 mb-1 tracking-widest uppercase">Langkah {step.number}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/diagnosis" className="btn-primary px-8 py-3">
              Coba Sekarang — Gratis
            </Link>
          </div>
        </div>
      </section>

      {/* ── AI Method Banner ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-1 bg-white rounded-2xl border border-slate-200 shadow-sm mb-8 animate-fade-in">
            <div className="px-6 py-2 bg-slate-50 rounded-xl text-sm font-medium text-slate-600">
              Metode AI Terpercaya
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 animate-fade-in delay-100 tracking-tight">
            Diagnosis Transparan & Dapat Dipercaya
          </h2>
          <p className="text-slate-500 mb-8 animate-fade-in delay-200 leading-relaxed">
            Menggunakan <strong className="text-slate-900 font-semibold">Certainty Factor (CF)</strong> dari sistem pakar
            MYCIN dan <strong className="text-slate-900 font-semibold">Forward Chaining</strong> untuk penelusuran aturan
            yang sistematis.
          </p>
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in delay-300">
            <span className="badge badge-green">Certainty Factor (MB - MD)</span>
            <span className="badge bg-blue-50 text-blue-700 border-blue-200">Forward Chaining Inference</span>
            <span className="badge bg-amber-50 text-amber-700 border-amber-200">Akurasi Tervalidasi Pakar</span>
          </div>
        </div>
      </section>
    </div>
  );
}
