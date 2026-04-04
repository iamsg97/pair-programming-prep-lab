import { NextResponse } from "next/server";
import { prepCards } from "@/lib/prep-content";

export async function GET() {
  return NextResponse.json({
    cards: prepCards,
    generatedAt: new Date().toISOString(),
  });
}
