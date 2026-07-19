import { rules } from "@/lib/data/rules";
import { diseases } from "@/lib/data/diseases";
import { symptoms } from "@/lib/data/symptoms";

export interface SymptomInput {
  id: string;
  cfUser: number; // Keyakinan user terhadap gejala (0.1 - 1.0)
}

export interface MatchedRule {
  ruleId: string;
  symptomId: string;
  symptomName: string;
  cfUser: number;
  cfPakar: number;
  cfRule: number; // CF_user × CF_pakar
}

export interface DiagnosisResult {
  diseaseId: string;
  diseaseName: string;
  scientificName: string;
  cfFinal: number;         // 0 – 1
  percentage: number;      // 0 – 100
  confidence: "Sangat Tinggi" | "Tinggi" | "Sedang" | "Rendah" | "Tidak Terdeteksi";
  matchedRules: MatchedRule[];
  recommendation: string;
  color: string;
}

/**
 * Kombinasi dua nilai CF secara sekuensial.
 * Formula: CF_combined = CF1 + CF2 × (1 - CF1)
 */
function combineCF(cf1: number, cf2: number): number {
  return cf1 + cf2 * (1 - cf1);
}

/**
 * Hitung label kepercayaan berdasarkan nilai CF final.
 */
function getConfidenceLabel(cf: number): DiagnosisResult["confidence"] {
  if (cf >= 0.8) return "Sangat Tinggi";
  if (cf >= 0.6) return "Tinggi";
  if (cf >= 0.4) return "Sedang";
  if (cf >= 0.2) return "Rendah";
  return "Tidak Terdeteksi";
}

/**
 * Mesin Inferensi Utama — CF + Forward Chaining
 *
 * Alur:
 * 1. Forward Chaining: filter semua aturan yang gejalanya cocok dengan input user
 * 2. Per aturan: hitung CF_rule = CF_user × CF_pakar
 * 3. Per penyakit: kombinasikan semua CF_rule secara sekuensial
 * 4. Urutkan penyakit berdasarkan CF_final (descending)
 */
export function diagnose(selectedSymptoms: SymptomInput[]): DiagnosisResult[] {
  if (selectedSymptoms.length === 0) return [];

  // Buat map symptomId → cfUser untuk lookup cepat
  const symptomMap = new Map<string, number>(
    selectedSymptoms.map((s) => [s.id, s.cfUser])
  );

  // STEP 1 — Forward Chaining: filter aturan yang cocok
  const matchingRules = rules.filter((rule) => symptomMap.has(rule.symptomId));

  if (matchingRules.length === 0) return [];

  // STEP 2 — Kelompokkan per penyakit dan hitung CF_rule per aturan
  const diseaseRuleMap = new Map<string, MatchedRule[]>();

  for (const rule of matchingRules) {
    const cfUser = symptomMap.get(rule.symptomId) ?? 0;
    const cfRule = cfUser * rule.cfPakar; // CF_user × CF_pakar

    const symptomData = symptoms.find((s) => s.id === rule.symptomId);
    const matchedRule: MatchedRule = {
      ruleId: rule.id,
      symptomId: rule.symptomId,
      symptomName: symptomData?.name ?? rule.symptomId,
      cfUser,
      cfPakar: rule.cfPakar,
      cfRule,
    };

    if (!diseaseRuleMap.has(rule.diseaseId)) {
      diseaseRuleMap.set(rule.diseaseId, []);
    }
    diseaseRuleMap.get(rule.diseaseId)!.push(matchedRule);
  }

  // STEP 3 — Kombinasi CF sekuensial per penyakit
  const results: DiagnosisResult[] = [];

  for (const [diseaseId, matchedRuleList] of diseaseRuleMap) {
    const diseaseData = diseases.find((d) => d.id === diseaseId);
    if (!diseaseData) continue;

    // Kombinasikan semua CF_rule secara sekuensial
    let cfCombined = matchedRuleList[0].cfRule;
    for (let i = 1; i < matchedRuleList.length; i++) {
      cfCombined = combineCF(cfCombined, matchedRuleList[i].cfRule);
    }

    // Clamp ke range [0, 1]
    cfCombined = Math.min(1, Math.max(0, cfCombined));

    results.push({
      diseaseId,
      diseaseName: diseaseData.name,
      scientificName: diseaseData.scientificName,
      cfFinal: cfCombined,
      percentage: Math.round(cfCombined * 100),
      confidence: getConfidenceLabel(cfCombined),
      matchedRules: matchedRuleList,
      recommendation: diseaseData.recommendation,
      color: diseaseData.color,
    });
  }

  // STEP 4 — Urutkan dari CF tertinggi ke terendah
  results.sort((a, b) => b.cfFinal - a.cfFinal);

  return results;
}
