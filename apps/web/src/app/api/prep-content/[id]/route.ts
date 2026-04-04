import { NextResponse } from "next/server";
import { prepCards } from "@/lib/prep-content";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const card = prepCards.find((item) => item.id === params.id);

  if (!card) {
    return NextResponse.json({ message: "Card not found." }, { status: 404 });
  }

  return NextResponse.json(card);
}
