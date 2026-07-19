import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { diseases } from "@/lib/data/diseases";
import { symptoms } from "@/lib/data/symptoms";
import { rules } from "@/lib/data/rules";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const disease = diseases.find((d) => d.id === id);
  if (!disease) return { title: "Penyakit Tidak Ditemukan" };
  return {
    title: `${disease.name} — CabaiExpert`,
    description: disease.description,
  };
}

export function generateStaticParams() {
  return diseases.map((d) => ({ id: d.id }));
}

export default async function DiseaseDetailPage({ params }: Props) {
  const { id } = await params;
  const disease = diseases.find((d) => d.id === id);
  if (!disease) notFound();

  const associatedRules = rules.filter((r) => r.diseaseId === disease.id);
  const associatedSymptoms = associatedRules.map((r) => ({
    ...r,
    symptomData: symptoms.find((s) => s.id === r.symptomId),
  })).sort((a, b) => b.cfPakar - a.cfPakar);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-6 animate-fade-in">
          <Link href="/" className="hover:text-slate-900 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/diseases" className="hover:text-slate-900 transition-colors">Ensiklopedia</Link>
          <span>/</span>
          <span style={{ color: disease.color }}>{disease.name}</span>
        </div>

        {/* Disease Header */}
        <div className="card-modern bg-white overflow-hidden mb-8 animate-slide-up relative">
          <div className="relative h-64 md:h-80 w-full bg-slate-100">
            <Image 
              src={disease.image} 
              alt={disease.name}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8">
              <div className="badge uppercase tracking-wider mb-3 bg-white/20 backdrop-blur-md text-white border-white/30 shadow-sm">
                {disease.id}
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-sm">{disease.name}</h1>
              <p className="text-sm md:text-base font-medium text-slate-300 italic">{disease.scientificName}</p>
            </div>
          </div>
          
          <div className="p-6 md:p-8">
            <p className="text-slate-600 leading-relaxed text-lg">{disease.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Penyebab */}
          <div className="card-modern bg-white p-6 animate-slide-up delay-100">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span className="p-1.5 bg-slate-100 rounded-md">🦠</span> Penyebab
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{disease.cause}</p>
          </div>

          {/* Rekomendasi */}
          <div className="card-modern bg-red-50/50 border-red-100 p-6 animate-slide-up delay-200">
            <h2 className="text-lg font-bold text-red-900 mb-3 flex items-center gap-2">
              <span className="p-1.5 bg-red-100 rounded-md">💊</span> Penanganan Segera
            </h2>
            <p className="text-sm text-red-800/80 font-medium leading-relaxed">{disease.recommendation}</p>
          </div>
        </div>

        {/* Gejala dengan CF */}
        <div className="card-modern bg-white p-6 mb-8 animate-slide-up delay-300">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-slate-100 rounded-md">🔍</span> Gejala & Bobot CF Pakar
          </h2>
          <div className="space-y-3">
            {associatedSymptoms.map(({ symptomData, cfPakar, id }) => (
              <div key={id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 transition-colors hover:bg-slate-100/50">
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900 mb-0.5">{symptomData?.name}</p>
                  <p className="text-xs text-slate-500">{symptomData?.description}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm">
                  <div className="w-20 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${cfPakar * 100}%`, background: disease.color }} />
                  </div>
                  <span className="text-sm font-bold w-10 text-right" style={{ color: disease.color }}>
                    {cfPakar.toFixed(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pencegahan */}
        <div className="card-modern bg-white p-6 mb-10 animate-slide-up delay-400">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-slate-100 rounded-md">🛡️</span> Langkah Pencegahan
          </h2>
          <ul className="space-y-4">
            {disease.prevention.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${disease.color}15`, color: disease.color }}>
                  {i + 1}
                </span>
                <span className="text-sm text-slate-600 leading-relaxed mt-0.5">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-500">
          <Link href="/diagnosis" className="btn-primary flex-1 py-4 text-base shadow-sm">
            Diagnosa Tanaman Saya
          </Link>
          <Link href="/diseases" className="btn-outline flex-1 py-4 text-base">
            Kembali ke Ensiklopedia
          </Link>
        </div>
      </div>
    </div>
  );
}
