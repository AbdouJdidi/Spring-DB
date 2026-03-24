import { NextResponse } from "next/server";
import pfex_db from "@/lib/db";

export async function GET() {
  try {
    const result1 = await pfex_db.query("SELECT current_database(), now()");

    return NextResponse.json({
      success: true,
      pfex_db: result1.rows[0],
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}