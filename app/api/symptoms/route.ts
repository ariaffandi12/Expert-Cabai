import { NextResponse } from "next/server";
import { symptoms } from "@/lib/data/symptoms";

export async function GET() {
  return NextResponse.json({ symptoms });
}
