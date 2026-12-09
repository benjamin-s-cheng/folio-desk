import { NextResponse } from "next/server";
import { decide } from "../../../../lib/desk/audit/policy.ts";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const detail = typeof body.detail === "string" ? body.detail : "";
  const priority = Number(body.priority || 1);
  const note = decide("save", detail, priority);
  const status = note.startsWith("block:") ? 400 : 201;
  return NextResponse.json(
    {
      externalId: body.externalId || "audit-folio",
      title: body.title || "audit event",
      lane: "audit",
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
    const detail = "Seeded audit event " + number + " for folio.";
    rows.push({
      externalId: "audit-folio-" + String(number).padStart(2, "0"),
      title: "audit event " + number,
      detail,
      note: decide("save", detail, 1 + (number % 5)),
    });
  }
  return NextResponse.json(rows);
}
