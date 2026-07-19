import { NextResponse } from "next/server";
import { diseases } from "@/lib/data/diseases";

export async function GET() {
  return NextResponse.json({ diseases });
}
