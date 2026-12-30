import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({ question: z.string().trim().min(3).max(2000) });

export async function POST(request: Request) {
  const parsed = requestSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid question." }, { status: 400 });
  }

  return NextResponse.json({
    answer: "The RAG tutor is not connected yet. In the implemented prototype, this answer will be grounded in retrieved Course 1 passages and include source links.",
    sources: [],
  });
}
