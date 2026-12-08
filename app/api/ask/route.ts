import { NextResponse } from "next/server";
import { answer } from "../../../lib/rank";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const question = typeof body.question === "string" ? body.question : "";
  return NextResponse.json(answer(question));
}
