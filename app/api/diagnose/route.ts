import { NextRequest, NextResponse } from "next/server";
import { diagnose, SymptomInput } from "@/lib/engine/cfEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { symptoms } = body as { symptoms: SymptomInput[] };

    if (!symptoms || !Array.isArray(symptoms)) {
      return NextResponse.json(
        { error: "Invalid input: symptoms array required" },
        { status: 400 }
      );
    }

    const results = diagnose(symptoms);

    return NextResponse.json({ results, timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "POST /api/diagnose with body: { symptoms: [{ id, cfUser }] }",
    example: {
      symptoms: [
        { id: "G01", cfUser: 0.9 },
        { id: "G03", cfUser: 0.8 },
      ],
    },
  });
}
