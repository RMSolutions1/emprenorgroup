'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/auth-client';

type Project = {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  division_slug: string | null;
  project_date: string | null;
  order_index: number;
  active: number;
  created_at: string;
};

type ServiceOption = { slug: string; title: string };

function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminProyectosPage() {
  const [list, setList] = useState<Project[]>([]);
  const [divisions, setDivisions] = useState<ServiceOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    image_url: '',
    division_slug: '',
    project_date: '',
    order_index: 0,
    active: 1,
  });
  const [uploading, setUploading] = useState(false);

  function load() {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    setError('');
    fetch('/api/admin/projects', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setList)
      .catch(() => setError('Error al cargar.'))
      .finally(() => setLoading(false));
  }

  function loadDivisions() {
    const token = getToken();
    if (!token) return;
    fetch('/api/admin/services', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : []))
      .then((arr: { slug: string; title: string }[]) => setDivisions(arr.map((s) => ({ slug: s.slug, title: s.title }))))
      .catch(() => {});
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (showNew || editingId) loadDivisions();
  }, [showNew, editingId]);

  function openEdit(p: Project) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      description: p.description || '',
      image_url: p.image_url || '',
      division_slug: p.division_slug || '',
      project_date: p.project_date || '',
      order_index: p.order_index,
      active: p.active,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setShowNew(false);
  }

  function onTitleChange(title: string) {
    setForm((f) => {
      const next = { ...f, title };
      if (showNew && !editingId && !f.slug) {
        next.slug = slugify(title);
      }
      return next;
    });
  }

  function saveEdit() {
    const token = getToken();
    if (!token) return;
    const slug = form.slug.trim() || slugify(form.title);
    const title = form.title.trim();
    if (!title) {
      setError('El título es obligatorio.');
      return;
    }
    if (!slug) {
      setError('El slug es obligatorio o se genera desde el título.');
      return;
    }
    setError('');
    const url = editingId ? `/api/admin/projects/${editingId}` : '/api/admin/projects';
    const method = editingId ? 'PATCH' : 'POST';
    const body = {
      title,
      slug,
      description: form.description.trim() || null,
      image_url: form.image_url.trim() || null,
      division_slug: form.division_slug.trim() || null,
      project_date: form.project_date.trim() || null,
      order_index: form.order_index,
      active: form.active,
    };
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        load();
        cancelEdit();
      })
      .catch(() => setError('Error al guardar.'));
  }

  async function uploadImage(file: File) {
    const token = getToken();
    if (!token) return;
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al subir');
      setForm((f) => ({ ...f, image_url: data.url }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al subir la imagen.');
    } finally {
      setUploading(false);
    }
  }

  function doDelete(id: number) {
    if (!confirm('¿Eliminar este proyecto?')) return;
    const token = getToken();
    if (!token) return;
    fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) load();
        else setError('Error al eliminar.');
      })
      .catch(() => setError('Error al eliminar.'));
  }

  if (loading) return <p className="text-steel-500">Cargando proyectos…</p>;

  return (
    <div>
      <h1 className="heading-2">Proyectos</h1>
      <p className="mt-2 text-steel-600">
        Cree y edite el portafolio de proyectos. Agregue título, descripción, imagen y asigne una división. El slug se puede generar automáticamente desde el título.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>
      )}
      <button
        type="button"
        onClick={() => {
          setShowNew(true);
          setForm({
            title: '',
            slug: '',
            description: '',
            image_url: '',
            division_slug: '',
            project_date: '',
            order_index: list.length,
            active: 1,
          });
        }}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
      >
        Nuevo proyecto
      </button>

      {(showNew || editingId) && (
        <div className="mt-6 rounded-xl border border-steel-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-primary">
            {editingId ? 'Editar proyecto' : 'Nuevo proyecto'}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Título *</label>
              <input
                placeholder="Ej: Centro Comercial Plaza Norte"
                value={form.title}
                onChange={(e) => onTitleChange(e.target.value)}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Slug (URL)</label>
              <input
                placeholder="Se genera del título si está vacío"
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Descripción</label>
              <textarea
                placeholder="Descripción del proyecto"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                rows={3}
              />
            </div>
            <div className="sm:col-span-2 space-y-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Imagen</label>
              <input
                placeholder="URL de la imagen o subir archivo"
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer rounded border border-steel-300 bg-steel-50 px-3 py-2 text-sm hover:bg-steel-100">
                  {uploading ? 'Subiendo…' : 'Subir imagen'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImage(f);
                      e.target.value = '';
                    }}
                  />
                </label>
                {form.image_url && (
                  <a
                    href={form.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent hover:underline"
                  >
                    Ver imagen
                  </a>
                )}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">División</label>
              <select
                value={form.division_slug}
                onChange={(e) => setForm((f) => ({ ...f, division_slug: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              >
                <option value="">Sin división</option>
                {divisions.map((d) => (
                  <option key={d.slug} value={d.slug}>{d.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Fecha (YYYY-MM-DD)</label>
              <input
                placeholder="2024-01-15"
                value={form.project_date}
                onChange={(e) => setForm((f) => ({ ...f, project_date: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Orden</label>
              <input
                type="number"
                min={0}
                value={form.order_index}
                onChange={(e) => setForm((f) => ({ ...f, order_index: parseInt(e.target.value, 10) || 0 }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                id="active-proj"
                checked={!!form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked ? 1 : 0 }))}
                className="rounded border-steel-300"
              />
              <label htmlFor="active-proj" className="text-sm font-medium text-steel-600">Activo (visible en el sitio)</label>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={saveEdit} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
              Guardar
            </button>
            <button type="button" onClick={cancelEdit} className="rounded-lg border border-steel-300 px-4 py-2 text-sm">
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-steel-200 bg-white">
        {list.length === 0 ? (
          <p className="p-8 text-center text-steel-500">No hay proyectos. Cree uno desde el botón anterior.</p>
        ) : (
          <ul className="divide-y divide-steel-100">
            {list.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div>
                  <p className="font-medium text-primary">{p.title}</p>
                  <p className="text-sm text-steel-500">
                    {p.slug}
                    {p.division_slug ? ` · ${p.division_slug}` : ''}
                    {p.project_date ? ` · ${p.project_date}` : ''}
                    {p.active ? '' : ' · (inactivo)'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => openEdit(p)} className="text-sm font-medium text-accent hover:underline">
                    Editar
                  </button>
                  <button type="button" onClick={() => doDelete(p.id)} className="text-sm text-red-600 hover:underline">
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
