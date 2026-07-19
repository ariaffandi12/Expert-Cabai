# 🌶️ CabaiExpert — Sistem Pakar Diagnosis Penyakit Tanaman Cabai

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-black?logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="TailwindCSS"/>
  <img src="https://img.shields.io/badge/Metode-Certainty_Factor-emerald" alt="CF"/>
  <img src="https://img.shields.io/badge/Inferensi-Forward_Chaining-blue" alt="Forward Chaining"/>
</p>

> Aplikasi web sistem pakar berbasis AI untuk mendiagnosis penyakit tanaman cabai menggunakan metode **Certainty Factor (CF)** dan **Forward Chaining**. Dikembangkan sebagai tugas UAS Mata Kuliah Kecerdasan Buatan.

---

## 📋 Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Fitur Utama](#-fitur-utama)
- [Penyakit yang Dapat Dideteksi](#-penyakit-yang-dapat-dideteksi)
- [Gejala yang Dianalisis](#-gejala-yang-dianalisis)
- [Metode Kecerdasan Buatan](#-metode-kecerdasan-buatan)
- [Struktur Proyek](#-struktur-proyek)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Cara Menjalankan](#-cara-menjalankan)
- [Alur Penggunaan](#-alur-penggunaan)
- [Basis Aturan (Rule Base)](#-basis-aturan-rule-base)
- [Contoh Perhitungan CF](#-contoh-perhitungan-cf)
- [Tim Pengembang](#-tim-pengembang)
- [Referensi](#-referensi)

---

## 🔍 Tentang Proyek

**CabaiExpert** adalah sistem pakar (*expert system*) berbasis web yang dirancang untuk membantu petani, peneliti, dan praktisi pertanian dalam mengidentifikasi penyakit tanaman cabai secara cepat dan akurat. Sistem ini menggunakan pendekatan kecerdasan buatan dengan dua metode utama:

- **Certainty Factor (CF)** — mengukur tingkat kepastian berdasarkan bobot kepercayaan pakar dan pengguna
- **Forward Chaining** — penelusuran aturan dari fakta gejala menuju kesimpulan (penyakit)

Sistem ini mampu mendeteksi **3 penyakit utama** yang paling sering menyerang tanaman cabai di Indonesia, dengan menganalisis **15+ gejala** yang dapat diamati langsung di lapangan.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 🩺 **Diagnosis Interaktif** | Pilih gejala dari daftar 15+ gejala yang dikategorikan |
| 🎚️ **Slider CF Pengguna** | Atur tingkat keyakinan terhadap setiap gejala (0.1 – 1.0) |
| 📊 **Hasil Terperinci** | Tampilan persentase kepastian dengan visualisasi gauge |
| 🧮 **Transparansi Perhitungan** | Langkah-langkah perhitungan CF ditampilkan secara detail |
| 💊 **Rekomendasi Penanganan** | Saran tindakan penanganan berdasarkan penyakit yang terdiagnosis |
| 📚 **Ensiklopedi Penyakit** | Halaman detail setiap penyakit beserta pencegahannya |
| 🖨️ **Cetak Laporan** | Fitur cetak hasil diagnosis sebagai laporan terstruktur |
| 📱 **Responsif** | Tampilan optimal di desktop, tablet, dan mobile |

---

## 🦠 Penyakit yang Dapat Dideteksi

### P01 — Antraknosa (*Colletotrichum spp.*)
Penyakit jamur yang menyerang buah cabai, menyebabkan lesion gelap dan pembusukan buah. Merupakan salah satu penyakit paling merusak di Indonesia.

**Gejala khas:** Lesion gelap pada buah, bercak coklat, buah membusuk, buah mengkerut

**Penyebab:** Jamur *Colletotrichum spp.* yang menyebar melalui percikan air hujan, serangga, dan kontak langsung antar tanaman.

**Penanganan:** Panen buah matang segera, semprot fungisida mankozeb/klorotalonil, dan buang buah terinfeksi jauh dari area pertanaman.

---

### P02 — Layu Fusarium (*Fusarium oxysporum*)
Penyakit tular tanah yang menyebabkan tanaman layu mendadak akibat kerusakan jaringan pembuluh batang dan akar.

**Gejala khas:** Tanaman layu mendadak, pembuluh batang berwarna coklat, akar membusuk, batang bawah busuk

**Penyebab:** Jamur *Fusarium oxysporum* yang hidup di tanah dan menyerang melalui akar, merusak jaringan pembuluh sehingga menghambat transportasi air.

**Penanganan:** Cabut dan bakar tanaman terinfeksi, sterilisasi tanah dengan fungisida sistemik, perbaiki drainase lahan.

---

### P03 — Virus Kuning (*Pepper Yellow Leaf Curl Virus / PYLCV*)
Penyakit virus yang ditularkan oleh kutu kebul (*Bemisia tabaci*), menyebabkan penguningan dan pengerutan daun.

**Gejala khas:** Daun menguning, daun menggulung, daun keriting/mosaik, kehadiran kutu kebul

**Penyebab:** Virus PYLCV yang ditularkan oleh kutu kebul (*Bemisia tabaci*). Infeksi virus tidak dapat disembuhkan, hanya dapat dicegah.

**Penanganan:** Semprot insektisida sistemik, cabut tanaman terinfeksi berat, pasang perangkap kuning untuk monitoring populasi vektor.

---

## 🔬 Gejala yang Dianalisis

### 🌶️ Visual Buah (G01–G04)
| ID | Gejala | Deskripsi |
|----|--------|-----------|
| G01 | Lesion gelap pada buah | Bercak kehitaman atau coklat tua pada permukaan buah cabai |
| G02 | Bercak coklat pada buah | Noda berwarna coklat pada kulit buah yang semakin melebar |
| G03 | Buah membusuk | Buah mengalami pembusukan lunak dan mengeluarkan bau |
| G04 | Buah mengkerut dan mengering | Buah menjadi keriput, mengering, dan tetap menggantung di pohon |

### 🍃 Visual Daun (G05–G09)
| ID | Gejala | Deskripsi |
|----|--------|-----------|
| G05 | Daun menguning | Warna daun berubah menjadi kuning, mulai dari tepi atau seluruh permukaan |
| G06 | Daun menggulung ke atas | Helaian daun menggulung atau melengkung ke arah atas |
| G07 | Daun keriting / mosaik | Permukaan daun tidak rata, keriting, atau berpola mosaik warna hijau-kuning |
| G08 | Daun muda mengecil | Daun-daun yang baru tumbuh berukuran lebih kecil dari normal |
| G09 | Daun gugur prematur | Daun rontok sebelum waktunya tanpa sebab yang jelas |

### 🌱 Batang & Akar (G10–G13)
| ID | Gejala | Deskripsi |
|----|--------|-----------|
| G10 | Tanaman layu mendadak | Seluruh tanaman layu secara tiba-tiba meskipun tanah cukup air |
| G11 | Pembuluh batang berwarna coklat | Saat batang dipotong, terlihat jaringan pembuluh berwarna coklat atau kemerahan |
| G12 | Akar membusuk | Akar tanaman berwarna coklat, lembek, dan membusuk |
| G13 | Batang bagian bawah busuk | Pangkal batang dekat permukaan tanah mengalami pembusukan |

### 🦟 Tanda Vektor (G14–G15)
| ID | Gejala | Deskripsi |
|----|--------|-----------|
| G14 | Kehadiran kutu kebul | Terlihat serangga kecil berwarna putih (kutu kebul/*Bemisia tabaci*) di bawah daun |
| G15 | Pertumbuhan tanaman terhambat | Tanaman tumbuh kerdil dan tidak berkembang sesuai usianya |

---

## 🧠 Metode Kecerdasan Buatan

### 1. Certainty Factor (CF)

Metode CF berasal dari sistem pakar MYCIN yang dikembangkan oleh Shortliffe & Buchanan (1975). CF mengukur tingkat kepastian suatu fakta atau aturan dalam rentang **0.0 – 1.0**.

#### Formula Inti

```
CF_rule      = CF_user × CF_pakar
CF_gabungan  = CF_lama + CF_baru × (1 − CF_lama)
CF_final     = CF_gabungan (setelah kombinasi semua aturan)
Persentase   = CF_final × 100%
```

**Keterangan:**
- `CF_user` → Nilai keyakinan pengguna terhadap gejala yang diamati (input slider, 0.1 – 1.0)
- `CF_pakar` → Nilai kepercayaan pakar terhadap aturan (ditetapkan dari literatur, 0.1 – 0.9)
- `CF_rule` → Hasil perkalian CF_user dan CF_pakar per aturan
- `CF_gabungan` → Kombinasi sekuensial semua CF_rule per penyakit

#### Label Kepercayaan
| Rentang CF | Label |
|------------|-------|
| 0.80 – 1.00 | Sangat Tinggi |
| 0.60 – 0.79 | Tinggi |
| 0.40 – 0.59 | Sedang |
| 0.20 – 0.39 | Rendah |
| 0.00 – 0.19 | Tidak Terdeteksi |

### 2. Forward Chaining

Forward Chaining adalah metode inferensi yang dimulai dari **fakta** (gejala yang dipilih pengguna) menuju **kesimpulan** (identifikasi penyakit).

**Alur Inferensi:**
1. Pengguna memilih gejala yang diamati → fakta tersimpan dalam *working memory*
2. Mesin inferensi memfilter semua aturan yang gejalanya cocok dengan fakta (*pattern matching*)
3. Untuk setiap penyakit yang memiliki aturan cocok, CF dihitung secara sekuensial
4. Hasil diurutkan dari CF tertinggi ke terendah
5. Penyakit dengan CF tertinggi ditetapkan sebagai diagnosis utama

```
[Fakta/Gejala] → [Pattern Matching] → [Basis Aturan] → [CF Calculation] → [Kesimpulan]
     ↑                                                                            |
  (Input User)                                                               (Penyakit)
```

---

## 📁 Struktur Proyek

```
cabai-expert/
├── app/                        # Next.js App Router
│   ├── page.tsx               # Halaman utama (landing page)
│   ├── layout.tsx             # Layout global aplikasi
│   ├── globals.css            # Stylesheet global + design system
│   ├── diagnosis/             # Halaman input gejala
│   ├── result/                # Halaman hasil diagnosis
│   │   └── page.tsx           # Tampilan CF, perhitungan, rekomendasi
│   ├── diseases/              # Ensiklopedi penyakit
│   │   └── [id]/              # Detail setiap penyakit
│   ├── about/                 # Halaman tentang sistem
│   ├── admin/                 # Panel admin
│   └── api/                   # API Routes Next.js
│       ├── diagnose/          # Endpoint diagnosis
│       ├── diseases/          # Endpoint data penyakit
│       └── symptoms/          # Endpoint data gejala
│
├── lib/                        # Library & logika inti
│   ├── data/                   # Basis pengetahuan
│   │   ├── diseases.ts        # Data penyakit (P01–P03)
│   │   ├── symptoms.ts        # Data gejala (G01–G15)
│   │   └── rules.ts           # Basis aturan CF (R01–R17)
│   └── engine/                 # Mesin inferensi
│       └── cfEngine.ts        # Implementasi CF + Forward Chaining
│
├── components/                 # Komponen React yang dapat digunakan ulang
│   └── ui/                     # Komponen UI
│
├── public/                     # Aset statis
│   └── images/                # Gambar penyakit & gejala
│
├── package.json               # Dependensi proyek
├── next.config.ts             # Konfigurasi Next.js
├── tsconfig.json              # Konfigurasi TypeScript
└── README.md                  # Dokumentasi proyek
```

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| [Next.js](https://nextjs.org) | 16.2.10 | Framework React fullstack (SSR + App Router) |
| [React](https://react.dev) | 19.2.4 | Library UI component-based |
| [TypeScript](https://typescriptlang.org) | ^5 | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com) | ^4 | Utility-first CSS framework |
| [next/image](https://nextjs.org/docs/app/api-reference/components/image) | — | Optimasi gambar otomatis |
| [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) | — | Optimasi font (Geist) |

---

## 🚀 Cara Menjalankan

### Prasyarat

Pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org) versi **18.x** atau lebih baru
- **npm**, **yarn**, **pnpm**, atau **bun**

### 1. Clone Repository

```bash
git clone <url-repository>
cd cabai-expert
```

### 2. Install Dependensi

```bash
npm install
# atau
yarn install
# atau
pnpm install
```

### 3. Jalankan Development Server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
# atau
bun dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Build untuk Produksi

```bash
npm run build
npm run start
```

### Perintah Tersedia

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Jalankan server pengembangan |
| `npm run build` | Build aplikasi untuk produksi |
| `npm run start` | Jalankan server produksi |
| `npm run lint` | Jalankan ESLint untuk cek kode |

---

## 🗺️ Alur Penggunaan

```
1. Buka Halaman Utama (/)
   └── Klik "Mulai Diagnosa Sekarang"

2. Halaman Diagnosis (/diagnosis)
   ├── Lihat daftar 15 gejala yang dikelompokkan berdasarkan kategori
   ├── Centang gejala yang terlihat pada tanaman
   ├── Atur slider CF (0.1–1.0) untuk setiap gejala yang dipilih
   └── Klik "Diagnosa Sekarang"

3. Halaman Hasil (/result)
   ├── Tab "Gejala"         → Daftar gejala yang dilaporkan beserta nilai CF
   ├── Tab "Perhitungan CF" → Langkah-langkah detail perhitungan
   └── Tab "Rekomendasi"    → Saran penanganan penyakit terdiagnosis

4. Halaman Detail Penyakit (/diseases/[id])
   └── Deskripsi lengkap, penyebab, dan langkah pencegahan
```

---

## 📐 Basis Aturan (Rule Base)

Total: **17 aturan** untuk 3 penyakit

### P01 — Antraknosa
| ID Aturan | Gejala | CF Pakar |
|-----------|--------|:--------:|
| R01 | G01 — Lesion gelap pada buah | 0.9 |
| R02 | G02 — Bercak coklat pada buah | 0.8 |
| R03 | G03 — Buah membusuk | 0.7 |
| R04 | G04 — Buah mengkerut dan mengering | 0.6 |
| R05 | G09 — Daun gugur prematur | 0.4 |

### P02 — Layu Fusarium
| ID Aturan | Gejala | CF Pakar |
|-----------|--------|:--------:|
| R06 | G10 — Tanaman layu mendadak | 0.9 |
| R07 | G11 — Pembuluh batang berwarna coklat | 0.9 |
| R08 | G12 — Akar membusuk | 0.8 |
| R09 | G13 — Batang bagian bawah busuk | 0.7 |
| R10 | G05 — Daun menguning | 0.5 |
| R11 | G09 — Daun gugur prematur | 0.4 |

### P03 — Virus Kuning (PYLCV)
| ID Aturan | Gejala | CF Pakar |
|-----------|--------|:--------:|
| R12 | G05 — Daun menguning | 0.8 |
| R13 | G06 — Daun menggulung ke atas | 0.9 |
| R14 | G07 — Daun keriting / mosaik | 0.9 |
| R15 | G08 — Daun muda mengecil | 0.8 |
| R16 | G14 — Kehadiran kutu kebul | 0.7 |
| R17 | G15 — Pertumbuhan tanaman terhambat | 0.6 |

---

## 🧮 Contoh Perhitungan CF

**Skenario:** Pengguna mengamati gejala *Lesion gelap pada buah* (G01) dengan keyakinan CF_user = 0.8 dan *Bercak coklat pada buah* (G02) dengan CF_user = 0.7.

**Langkah 1 — Hitung CF_rule per aturan:**
```
CF_rule (R01) = CF_user × CF_pakar = 0.8 × 0.9 = 0.7200
CF_rule (R02) = CF_user × CF_pakar = 0.7 × 0.8 = 0.5600
```

**Langkah 2 — Kombinasi Sekuensial:**
```
CF₁ = 0.7200
CF₂ = CF₁ + CF_rule(R02) × (1 − CF₁)
     = 0.7200 + 0.5600 × (1 − 0.7200)
     = 0.7200 + 0.5600 × 0.2800
     = 0.7200 + 0.1568
     = 0.8768
```

**Hasil:** CF Final P01 = **0.8768** → **87.68%** → Label: **Sangat Tinggi** ✅

---

## 👥 Tim Pengembang

> **Kelompok 10 — IF46A**  
> Mata Kuliah: Kecerdasan Buatan  
> Semester 6 — Tahun Ajaran 2025/2026

---

## 📖 Referensi

1. Shortliffe, E. H., & Buchanan, B. G. (1975). *A model of inexact reasoning in medicine*. Mathematical Biosciences, 23(3-4), 351-379.
2. Kusumadewi, S. (2003). *Artificial Intelligence (Teknik dan Aplikasinya)*. Graha Ilmu, Yogyakarta.
3. Balai Penelitian Tanaman Sayuran (BALITSA). *Panduan Pengendalian Penyakit Tanaman Cabai*. Kementerian Pertanian RI.
4. [Next.js Documentation](https://nextjs.org/docs) — Dokumentasi resmi framework Next.js.
5. [React Documentation](https://react.dev) — Dokumentasi resmi library React.

---

<p align="center">
  Dibuat dengan ❤️ untuk pertanian Indonesia yang lebih cerdas 🇮🇩
</p>
