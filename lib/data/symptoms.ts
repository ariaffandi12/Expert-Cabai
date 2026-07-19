export interface Symptom {
  id: string;
  name: string;
  description: string;
  category: "visual_buah" | "visual_daun" | "batang_akar" | "vektor";
  categoryLabel: string;
  image?: string;
}

export const symptoms: Symptom[] = [
  // Visual Buah
  {
    id: "G01",
    name: "Lesion gelap pada buah",
    description: "Bercak kehitaman atau coklat tua pada permukaan buah cabai",
    category: "visual_buah",
    categoryLabel: "Visual Buah",
    image: "/images/symptom_g01.png",
  },
  {
    id: "G02",
    name: "Bercak coklat pada buah",
    description: "Noda berwarna coklat pada kulit buah yang semakin melebar",
    category: "visual_buah",
    categoryLabel: "Visual Buah",
    image: "/images/symptom_g02.png",
  },
  {
    id: "G03",
    name: "Buah membusuk",
    description: "Buah mengalami pembusukan lunak dan mengeluarkan bau",
    category: "visual_buah",
    categoryLabel: "Visual Buah",
    image: "/images/symptom_g03.png",
  },
  {
    id: "G04",
    name: "Buah mengkerut dan mengering",
    description: "Buah menjadi keriput, mengering, dan tetap menggantung di pohon",
    category: "visual_buah",
    categoryLabel: "Visual Buah",
    image: "/images/symptom_g04.png",
  },
  // Visual Daun
  {
    id: "G05",
    name: "Daun menguning",
    description: "Warna daun berubah menjadi kuning, mulai dari tepi atau seluruh permukaan",
    category: "visual_daun",
    categoryLabel: "Visual Daun",
    image: "/images/symptom_g05.png",
  },
  {
    id: "G06",
    name: "Daun menggulung ke atas",
    description: "Helaian daun menggulung atau melengkung ke arah atas",
    category: "visual_daun",
    categoryLabel: "Visual Daun",
    image: "/images/symptom_g06.png",
  },
  {
    id: "G07",
    name: "Daun keriting / mosaik",
    description: "Permukaan daun tidak rata, keriting, atau berpola mosaik warna hijau-kuning",
    category: "visual_daun",
    categoryLabel: "Visual Daun",
    image: "/images/symptom_g07.png",
  },
  {
    id: "G08",
    name: "Daun muda mengecil",
    description: "Daun-daun yang baru tumbuh berukuran lebih kecil dari normal",
    category: "visual_daun",
    categoryLabel: "Visual Daun",
    image: "/images/symptom_g08.png",
  },
  {
    id: "G09",
    name: "Daun gugur prematur",
    description: "Daun rontok sebelum waktunya tanpa sebab yang jelas",
    category: "visual_daun",
    categoryLabel: "Visual Daun",
    image: "/images/symptom_g09.png",
  },
  // Batang dan Akar
  {
    id: "G10",
    name: "Tanaman layu mendadak",
    description: "Seluruh tanaman layu secara tiba-tiba meskipun tanah cukup air",
    category: "batang_akar",
    categoryLabel: "Batang & Akar",
    image: "/images/symptom_g10.png",
  },
  {
    id: "G11",
    name: "Pembuluh batang berwarna coklat",
    description: "Saat batang dipotong, terlihat jaringan pembuluh berwarna coklat atau kemerahan",
    category: "batang_akar",
    categoryLabel: "Batang & Akar",
    image: "/images/symptom_g11.png",
  },
  {
    id: "G12",
    name: "Akar membusuk",
    description: "Akar tanaman berwarna coklat, lembek, dan membusuk",
    category: "batang_akar",
    categoryLabel: "Batang & Akar",
    image: "/images/symptom_g12.png",
  },
  {
    id: "G13",
    name: "Batang bagian bawah busuk",
    description: "Pangkal batang dekat permukaan tanah mengalami pembusukan",
    category: "batang_akar",
    categoryLabel: "Batang & Akar",
    image: "/images/symptom_g13.png",
  },
  // Tanda Vektor
  {
    id: "G14",
    name: "Kehadiran kutu kebul",
    description: "Terlihat serangga kecil berwarna putih (kutu kebul/Bemisia tabaci) di bawah daun",
    category: "vektor",
    categoryLabel: "Tanda Vektor",
    image: "/images/symptom_g14.png",
  },
  {
    id: "G15",
    name: "Pertumbuhan tanaman terhambat",
    description: "Tanaman tumbuh kerdil dan tidak berkembang sesuai usianya",
    category: "vektor",
    categoryLabel: "Tanda Vektor",
    image: "/images/symptom_g15.png",
  },
];

export const categoryColors: Record<string, string> = {
  visual_buah: "from-red-500/20 to-red-600/10 border-red-500/30",
  visual_daun: "from-green-500/20 to-green-600/10 border-green-500/30",
  batang_akar: "from-amber-500/20 to-amber-600/10 border-amber-500/30",
  vektor: "from-purple-500/20 to-purple-600/10 border-purple-500/30",
};

export const categoryIcons: Record<string, string> = {
  visual_buah: "🌶️",
  visual_daun: "🍃",
  batang_akar: "🌱",
  vektor: "🦟",
};
