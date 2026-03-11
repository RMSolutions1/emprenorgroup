import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { requireAdmin } from '@/lib/api-auth';

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const pool = getPool();
    const [rows] = await pool.execute(
      'SELECT id, name, logo_url, order_index, active, created_at FROM clients ORDER BY order_index ASC, id ASC'
    );
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const body = await request.json();
    const name = body.name != null ? String(body.name).trim() : '';
    const logoUrl = body.logo_url != null ? String(body.logo_url).trim() : null;
    const orderIndex = body.order_index != null ? Math.max(0, Number(body.order_index)) : 0;
    const active = body.active !== undefined ? (body.active ? 1 : 0) : 1;
    if (!name) {
      return NextResponse.json({ error: 'El nombre es obligatorio.' }, { status: 400 });
    }
    const pool = getPool();
    const [result] = await pool.execute(
      'INSERT INTO clients (name, logo_url, order_index, active) VALUES (?, ?, ?, ?) RETURNING id',
      [name, logoUrl, orderIndex, active]
    );
    const rows = result as { id: number }[];
    return NextResponse.json({ id: rows[0]?.id, name, logo_url: logoUrl, order_index: orderIndex, active });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
