import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { requireAdmin } from '@/lib/api-auth';
import { hashPassword } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const pool = getPool();
    const [rows] = await pool.execute(
      `SELECT u.id, u.email, u.full_name, u.role_id, u.phone, u.company_name, u.active, u.created_at, r.slug AS role_slug, r.name AS role_name
       FROM users u
       JOIN roles r ON r.id = u.role_id
       ORDER BY u.created_at DESC`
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
    const email = body.email != null ? String(body.email).trim().toLowerCase() : '';
    const password = body.password != null ? String(body.password) : '';
    const fullName = body.full_name != null ? String(body.full_name).trim() : '';
    const roleId = body.role_id != null ? parseInt(String(body.role_id), 10) : 1;
    const phone = body.phone != null ? String(body.phone).trim() : null;
    const companyName = body.company_name != null ? String(body.company_name).trim() : null;

    if (!email) {
      return NextResponse.json({ error: 'El email es obligatorio.' }, { status: 400 });
    }
    if (!password || password.length < 6) {
      return NextResponse.json({ error: 'La contraseña es obligatoria y debe tener al menos 6 caracteres.' }, { status: 400 });
    }

    const pool = getPool();
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if ((existing as { id: number }[]).length > 0) {
      return NextResponse.json({ error: 'Ya existe un usuario con ese email.' }, { status: 400 });
    }

    const [roleRows] = await pool.execute('SELECT id FROM roles WHERE id = ?', [roleId]);
    if ((roleRows as { id: number }[]).length === 0) {
      return NextResponse.json({ error: 'Rol no válido.' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    await pool.execute(
      'INSERT INTO users (email, password_hash, full_name, role_id, phone, company_name, active) VALUES (?, ?, ?, ?, ?, ?, 1)',
      [email, passwordHash, fullName || email.split('@')[0], roleId, phone, companyName]
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
