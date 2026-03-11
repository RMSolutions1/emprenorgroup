import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET() {
  try {
    const pool = getPool();
    const [rows] = await pool.execute(
      'SELECT id, name, logo_url, order_index FROM clients WHERE active = 1 ORDER BY order_index ASC, id ASC'
    );
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json([]);
  }
}
