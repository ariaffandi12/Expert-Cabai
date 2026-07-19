export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  cause: string;
  prevention: string[];
  recommendation: string;
  color: string;
  image: string;
}

export const diseases: Disease[] = [
  {
    id: "P01",
    name: "Antraknosa",
    scientificName: "Colletotrichum spp.",
    description: "Antraknosa adalah penyakit jamur yang menyerang buah cabai, menyebabkan lesion gelap dan pembusukan buah. Penyakit ini merupakan salah satu penyakit paling merusak pada tanaman cabai di Indonesia.",
    cause: "Jamur Colletotrichum spp. yang menyebar melalui percikan air hujan, serangga, dan kontak langsung antar tanaman.",
    prevention: [
      "Gunakan benih bersertifikat bebas penyakit",
      "Atur jarak tanam yang cukup untuk sirkulasi udara",
      "Hindari penyiraman berlebihan terutama sore hari",
      "Lakukan rotasi tanaman setiap musim",
      "Semprot fungisida preventif sebelum musim hujan"
    ],
    recommendation: "Segera panen buah yang sudah matang, semprot fungisida berbahan aktif mankozeb atau klorotalonil, dan buang buah yang terinfeksi jauh dari area pertanaman.",
    color: "#dc2626",
    image: "/images/antraknosa.png"
  },
  {
    id: "P02",
    name: "Layu Fusarium",
    scientificName: "Fusarium oxysporum",
    description: "Layu Fusarium adalah penyakit tular tanah yang menyebabkan tanaman cabai layu mendadak akibat infeksi pada sistem pembuluh batang dan akar. Penyakit ini sulit dikendalikan setelah menginfeksi tanaman.",
    cause: "Jamur Fusarium oxysporum yang hidup di tanah dan menyerang melalui akar, merusak jaringan pembuluh sehingga menghambat transportasi air.",
    prevention: [
      "Gunakan varietas cabai tahan Fusarium",
      "Perbaiki drainase lahan agar tidak becek",
      "Sterilisasi media tanam sebelum digunakan",
      "Hindari luka pada akar saat penanaman",
      "Aplikasikan Trichoderma sp. sebagai agen biokontrol"
    ],
    recommendation: "Cabut dan bakar tanaman yang terinfeksi, lakukan sterilisasi tanah dengan fungisida sistemik, dan perbaiki drainase lahan.",
    color: "#16a34a",
    image: "/images/fusarium.png"
  },
  {
    id: "P03",
    name: "Virus Kuning",
    scientificName: "Pepper Yellow Leaf Curl Virus (PYLCV)",
    description: "Virus Kuning atau Pepper Yellow Leaf Curl Virus menyebabkan penguningan dan pengerutan daun tanaman cabai. Virus ini ditularkan oleh serangga vektor kutu kebul (Bemisia tabaci) dan menyebar dengan cepat.",
    cause: "Virus PYLCV yang ditularkan oleh kutu kebul (Bemisia tabaci). Infeksi virus tidak dapat disembuhkan, hanya dapat dicegah.",
    prevention: [
      "Gunakan insektisida sistemik untuk mengendalikan kutu kebul",
      "Pasang mulsa plastik perak untuk mengusir vektor",
      "Gunakan benih dari tanaman sehat",
      "Lakukan sanitasi lingkungan kebun secara rutin",
      "Tanam tanaman penghalang (barier crop) di sekeliling kebun"
    ],
    recommendation: "Semprot insektisida sistemik untuk membunuh kutu kebul, cabut tanaman yang terinfeksi berat, dan pasang perangkap kuning untuk monitoring populasi vektor.",
    color: "#eab308",
    image: "/images/virus_kuning.png"
  }
];
