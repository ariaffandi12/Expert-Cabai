import Link from "next/link";
import Image from "next/image";
import { diseases } from "@/lib/data/diseases";

export const metadata = {
  title: "Ensiklopedia Penyakit Cabai — CabaiExpert",
  description: "Pelajari 3 penyakit utama tanaman cabai: Antraknosa, Layu Fusarium, dan Virus Kuning.",
};

export default function DiseasesPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-600">📖 Ensiklopedia Penyakit</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Penyakit Tanaman Cabai</h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Kenali 3 penyakit utama yang paling sering menyerang tanaman cabai di Indonesia beserta gejala, penyebab, dan cara penanganannya.
          </p>
        </div>

        {/* Disease Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {diseases.map((disease, i) => (
            <Link
              key={disease.id}
              href={`/diseases/${disease.id}`}
              className="card-hover overflow-hidden group animate-slide-up bg-white flex flex-col"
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
                <div className="absolute top-4 right-4">
                  <div className="badge font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md shadow-sm border-0" style={{ color: disease.color }}>
                    {disease.id}
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">{disease.name}</h2>
                <p className="text-sm font-medium text-slate-400 italic mb-4">{disease.scientificName}</p>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-6 flex-1">{disease.description}</p>
                <div className="flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2 mt-auto"
                  style={{ color: disease.color }}>
                  Lihat Detail Lengkap <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center card-modern p-10 bg-white">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Tidak yakin penyakit apa yang menyerang?</h3>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">Sistem pakar kami siap membantu mendiagnosis masalah tanaman cabai Anda dengan tingkat akurasi tinggi.</p>
          <Link href="/diagnosis" className="btn-primary shadow-sm">
            Diagnosa Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}
