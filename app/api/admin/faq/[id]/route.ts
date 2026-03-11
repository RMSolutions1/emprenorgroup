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
    const question = body.question != null ? String(body.question).trim() : null;
    const answer = body.answer != null ? String(body.answer).trim() : null;
    const order_index = body.order_index != null ? Math.max(0, Number(body.order_index)) : null;
    const pool = getPool();
    if (question !== null || answer !== null || order_index !== null) {
      const updates: string[] = [];
      const values: (string | number)[] = [];
      if (question !== null) {
        updates.push('question = ?');
        values.push(question);
      }
      if (answer !== null) {
        updates.push('answer = ?');
        values.push(answer);
      }
      if (order_index !== null) {
        updates.push('order_index = ?');
        values.push(order_index);
      }
      values.push(id);
      await pool.execute(
        `UPDATE faq SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }
    const [rows] = await pool.execute('SELECT id, question, answer, order_index FROM faq WHERE id = ?', [id]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return NextResponse.json({ error: 'No encontrado.' }, { status: 404 });
    return NextResponse.json(row);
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
    await pool.execute('DELETE FROM faq WHERE id = ?', [id]);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
