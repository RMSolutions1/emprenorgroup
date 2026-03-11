import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { requireAdmin } from '@/lib/api-auth';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  }
  try {
    const body = await request.json();
    const pool = getPool();
    const updates: string[] = [];
    const values: (string | number | null)[] = [];
    if (body.name !== undefined) {
      updates.push('name = ?');
      values.push(String(body.name).trim());
    }
    if (body.logo_url !== undefined) {
      updates.push('logo_url = ?');
      values.push(body.logo_url == null ? null : String(body.logo_url).trim());
    }
    if (body.order_index !== undefined) {
      updates.push('order_index = ?');
      values.push(Math.max(0, Number(body.order_index)));
    }
    if (body.active !== undefined) {
      updates.push('active = ?');
      values.push(body.active ? 1 : 0);
    }
    if (updates.length === 0) return NextResponse.json({ success: true });
    values.push(id);
    await pool.execute(`UPDATE clients SET ${updates.join(', ')} WHERE id = ?`, values);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAdmin(_request);
  if (auth.error) return auth.error;
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  }
  try {
    const pool = getPool();
    await pool.execute('DELETE FROM clients WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
