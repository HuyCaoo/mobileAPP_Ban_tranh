import { NextResponse } from "next/server";
import { getPool } from "@/lib/mysql";

export const runtime = "nodejs";

export async function GET() {
  try {
    const pool = getPool();

    const [products] = await pool.query("SELECT * FROM orders");

    return NextResponse.json({
        products
    });
  } catch (e: any) {
  console.error("API /devices error:", e.message, e.stack);
  return NextResponse.json({ error: e.message }, { status: 500 });
}

}