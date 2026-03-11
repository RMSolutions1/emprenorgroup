import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { requireAdmin } from '@/lib/api-auth';

function num(rows: Record<string, unknown>[]): number {
  return Number(rows[0]?.total ?? rows[0]?.count ?? 0) || 0;
}

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const pool = getPool();
    const [
      [contactsRows],
      [requestsRows],
      [projectsRows],
      [blogRows],
      [contactsNewRows],
      [requestsPendingRows],
      [contactsLast7Rows],
      [contactsPrev7Rows],
      [requestsLast7Rows],
      [requestsPrev7Rows],
      [contactsByDayRows],
      [requestsByDayRows],
      [requestsBySourceRows],
    ] = await Promise.all([
      pool.execute('SELECT COUNT(*) AS total FROM contacts'),
      pool.execute('SELECT COUNT(*) AS total FROM requests'),
      pool.execute('SELECT COUNT(*) AS total FROM projects WHERE active = 1'),
      pool.execute('SELECT COUNT(*) AS total FROM blog_posts WHERE active = 1 AND published_at IS NOT NULL'),
      pool.execute("SELECT COUNT(*) AS total FROM contacts WHERE status = 'nuevo'"),
      pool.execute("SELECT COUNT(*) AS total FROM requests WHERE status = 'nuevo'"),
      pool.execute("SELECT COUNT(*) AS total FROM contacts WHERE created_at >= NOW() - INTERVAL '7 days'"),
      pool.execute("SELECT COUNT(*) AS total FROM contacts WHERE created_at >= NOW() - INTERVAL '14 days' AND created_at < NOW() - INTERVAL '7 days'"),
      pool.execute("SELECT COUNT(*) AS total FROM requests WHERE created_at >= NOW() - INTERVAL '7 days'"),
      pool.execute("SELECT COUNT(*) AS total FROM requests WHERE created_at >= NOW() - INTERVAL '14 days' AND created_at < NOW() - INTERVAL '7 days'"),
      pool.execute(
        "SELECT (created_at AT TIME ZONE 'UTC')::date AS day, COUNT(*) AS count FROM contacts WHERE created_at >= NOW() - INTERVAL '14 days' GROUP BY (created_at AT TIME ZONE 'UTC')::date ORDER BY day ASC"
      ),
      pool.execute(
        "SELECT (created_at AT TIME ZONE 'UTC')::date AS day, COUNT(*) AS count FROM requests WHERE created_at >= NOW() - INTERVAL '14 days' GROUP BY (created_at AT TIME ZONE 'UTC')::date ORDER BY day ASC"
      ),
      pool.execute(
        "SELECT source, COUNT(*) AS count FROM requests WHERE created_at >= NOW() - INTERVAL '30 days' GROUP BY source ORDER BY count DESC"
      ),
    ]);

    const contactsByDay = (contactsByDayRows as { day: string; count: number }[]).map((r) => ({
      date: r.day,
      contactos: Number(r.count),
    }));
    const requestsByDay = (requestsByDayRows as { day: string; count: number }[]).map((r) => ({
      date: r.day,
      solicitudes: Number(r.count),
    }));
    const requestsBySource = (requestsBySourceRows as { source: string; count: number }[]).map((r) => ({
      name: r.source === 'cotizacion' ? 'Cotización' : r.source === 'calculadora' ? 'Calculadora' : r.source === 'contacto' ? 'Contacto' : r.source,
      value: Number(r.count),
    }));

    return NextResponse.json({
      contacts: num(contactsRows as Record<string, unknown>[]),
      requests: num(requestsRows as Record<string, unknown>[]),
      projects: num(projectsRows as Record<string, unknown>[]),
      blog: num(blogRows as Record<string, unknown>[]),
      contactsNew: num(contactsNewRows as Record<string, unknown>[]),
      requestsPending: num(requestsPendingRows as Record<string, unknown>[]),
      contactsLast7: num(contactsLast7Rows as Record<string, unknown>[]),
      contactsPrev7: num(contactsPrev7Rows as Record<string, unknown>[]),
      requestsLast7: num(requestsLast7Rows as Record<string, unknown>[]),
      requestsPrev7: num(requestsPrev7Rows as Record<string, unknown>[]),
      contactsByDay,
      requestsByDay,
      requestsBySource,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
