export interface Rule {
  id: string;
  diseaseId: string;
  diseaseName: string;
  symptomId: string;
  cfPakar: number; // Nilai CF dari pakar (0-1)
}

// Basis Aturan CF — dikombinasikan dengan Forward Chaining
// CF_pakar ditetapkan berdasarkan literatur pakar dan jurnal referensi
export const rules: Rule[] = [
  // ────────────────────────────────────────────────
  // P01 — Antraknosa (Colletotrichum spp.)
  // ────────────────────────────────────────────────
  { id: "R01", diseaseId: "P01", diseaseName: "Antraknosa",         symptomId: "G01", cfPakar: 0.9 },
  { id: "R02", diseaseId: "P01", diseaseName: "Antraknosa",         symptomId: "G02", cfPakar: 0.8 },
  { id: "R03", diseaseId: "P01", diseaseName: "Antraknosa",         symptomId: "G03", cfPakar: 0.7 },
  { id: "R04", diseaseId: "P01", diseaseName: "Antraknosa",         symptomId: "G04", cfPakar: 0.6 },
  { id: "R05", diseaseId: "P01", diseaseName: "Antraknosa",         symptomId: "G09", cfPakar: 0.4 },

  // ────────────────────────────────────────────────
  // P02 — Layu Fusarium (Fusarium oxysporum)
  // ────────────────────────────────────────────────
  { id: "R06", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G10", cfPakar: 0.9 },
  { id: "R07", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G11", cfPakar: 0.9 },
  { id: "R08", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G12", cfPakar: 0.8 },
  { id: "R09", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G13", cfPakar: 0.7 },
  { id: "R10", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G05", cfPakar: 0.5 },
  { id: "R11", diseaseId: "P02", diseaseName: "Layu Fusarium",      symptomId: "G09", cfPakar: 0.4 },

  // ────────────────────────────────────────────────
  // P03 — Virus Kuning (PYLCV)
  // ────────────────────────────────────────────────
  { id: "R12", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G05", cfPakar: 0.8 },
  { id: "R13", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G06", cfPakar: 0.9 },
  { id: "R14", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G07", cfPakar: 0.9 },
  { id: "R15", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G08", cfPakar: 0.8 },
  { id: "R16", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G14", cfPakar: 0.7 },
  { id: "R17", diseaseId: "P03", diseaseName: "Virus Kuning",       symptomId: "G15", cfPakar: 0.6 },
];
