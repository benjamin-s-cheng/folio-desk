import { NextResponse } from "next/server";
import { decide } from "../../../../lib/desk/policy/policy.ts";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const detail = typeof body.detail === "string" ? body.detail : "";
  const priority = Number(body.priority || 1);
  const note = decide("save", detail, priority);
  const status = note.startsWith("block:") ? 400 : 201;
  return NextResponse.json(
    {
      externalId: body.externalId || "policy-folio",
      title: body.title || "policy clause",
      lane: "policy",
      detail,
      openItem: status === 201,
      priority,
      note,
    },
    { status },
  );
}

export async function GET() {
  const rows = [];
  for (let number = 1; number <= 24; number += 1) {
    const detail = "Seeded policy clause " + number + " for folio.";
    rows.push({
      externalId: "policy-folio-" + String(number).padStart(2, "0"),
      title: "policy clause " + number,
      detail,
      note: decide("save", detail, 1 + (number % 5)),
    });
  }
  return NextResponse.json(rows);
}
