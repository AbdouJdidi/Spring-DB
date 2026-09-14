import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request) {
  const { name, phone, message } = await request.json();

  if (!name || !phone || !message) {
    return NextResponse.json(
      { error: "Name, phone, and message are all required." },
      { status: 400 }
    );
  }

  await prisma.contactMessage.create({
    data: { name, phone, message },
  });

  return NextResponse.json({ ok: true });
}