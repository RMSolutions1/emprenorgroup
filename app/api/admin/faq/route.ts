import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { requireAdmin } from '@/lib/api-auth';

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const pool = getPool();
    const [rows] = await pool.execute(
      'SELECT id, question, answer, order_index, created_at FROM faq ORDER BY order_index ASC, id ASC'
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
    const question = body.question != null ? String(body.question).trim() : '';
    const answer = body.answer != null ? String(body.answer).trim() : '';
    const order_index = Math.max(0, Number(body.order_index) || 0);
    if (!question || !answer) {
      return NextResponse.json({ error: 'Pregunta y respuesta son obligatorios.' }, { status: 400 });
    }
    const pool = getPool();
    const [result] = await pool.execute(
      'INSERT INTO faq (question, answer, order_index) VALUES (?, ?, ?) RETURNING id',
      [question, answer, order_index]
    );
    const rows = result as { id: number }[];
    return NextResponse.json({ id: rows[0]?.id, question, answer, order_index });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
