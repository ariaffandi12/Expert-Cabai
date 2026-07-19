import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "CabaiExpert — Sistem Pakar Diagnosis Penyakit Tanaman Cabai",
  description:
    "Sistem pakar berbasis web untuk mendiagnosis penyakit tanaman cabai menggunakan metode Certainty Factor (CF) dan Forward Chaining. Identifikasi Antraknosa, Layu Fusarium, dan Virus Kuning secara akurat.",
  keywords: ["sistem pakar", "penyakit cabai", "certainty factor", "forward chaining", "pertanian", "diagnosa"],
  authors: [{ name: "Kelompok 10 IF46A" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-200">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
