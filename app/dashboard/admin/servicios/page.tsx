'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/auth-client';

type Service = {
  id: number;
  slug: string;
  title: string;
  short_title: string;
  description: string | null;
  long_description: string | null;
  icon: string | null;
  image_url: string | null;
  order_index: number;
  active: number;
};

const ICON_OPTIONS = [
  { value: '', label: 'Sin icono' },
  { value: 'building', label: 'Edificio (building)' },
  { value: 'engineering', label: 'Ingeniería (engineering)' },
  { value: 'snowflake', label: 'Clima (snowflake)' },
  { value: 'home', label: 'Casa (home)' },
  { value: 'wrench', label: 'Herramienta (wrench)' },
  { value: 'zap', label: 'Electricidad (zap)' },
  { value: 'store', label: 'Tienda (store)' },
  { value: 'factory', label: 'Fábrica (factory)' },
];

export default function AdminServiciosPage() {
  const [list, setList] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({
    slug: '',
    title: '',
    short_title: '',
    description: '',
    long_description: '',
    icon: '',
    image_url: '',
    order_index: 0,
    active: 1,
  });
  const [uploading, setUploading] = useState(false);

  function load() {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    setError('');
    fetch('/api/admin/services', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setList)
      .catch(() => setError('Error al cargar.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  function openEdit(s: Service) {
    setEditingId(s.id);
    setForm({
      slug: s.slug,
      title: s.title,
      short_title: s.short_title || '',
      description: s.description || '',
      long_description: s.long_description || '',
      icon: s.icon || '',
      image_url: s.image_url || '',
      order_index: s.order_index,
      active: s.active,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setShowNew(false);
  }

  function saveEdit() {
    const token = getToken();
    if (!token) return;
    const url = editingId ? `/api/admin/services/${editingId}` : '/api/admin/services';
    const method = editingId ? 'PATCH' : 'POST';
    const body = {
      slug: form.slug.trim().toLowerCase().replace(/\s+/g, '-'),
      title: form.title.trim(),
      short_title: form.short_title.trim() || form.title.trim(),
      description: form.description.trim() || null,
      long_description: form.long_description.trim() || null,
      icon: form.icon.trim() || null,
      image_url: form.image_url.trim() || null,
      order_index: form.order_index,
      active: form.active,
    };
    if (!body.slug || !body.title) {
      setError('Slug y título son obligatorios.');
      return;
    }
    setError('');
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error || 'Error al guardar');
        }
        load();
        cancelEdit();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Error al guardar.'));
  }

  function doDelete(id: number) {
    if (!confirm('¿Eliminar este servicio? Puede afectar el menú del sitio.')) return;
    const token = getToken();
    if (!token) return;
    fetch(`/api/admin/services/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) load();
        else setError('Error al eliminar.');
      })
      .catch(() => setError('Error al eliminar.'));
  }

  if (loading) return <p className="text-steel-500">Cargando servicios…</p>;

  return (
    <div>
      <h1 className="heading-2">Servicios</h1>
      <p className="mt-2 text-steel-600">
        Cree y edite los servicios o divisiones que aparecen en el menú y en la página de inicio. Descripción corta para tarjetas; descripción larga para la página de detalle del servicio.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>
      )}
      <button
        type="button"
        onClick={() => {
          setShowNew(true);
          setForm({
            slug: '',
            title: '',
            short_title: '',
            description: '',
            long_description: '',
            icon: '',
            image_url: '',
            order_index: list.length,
            active: 1,
          });
        }}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
      >
        Nuevo servicio
      </button>

      {(showNew || editingId) && (
        <div className="mt-6 rounded-xl border border-steel-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-primary">
            {editingId ? 'Editar servicio' : 'Nuevo servicio'}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Slug (URL) *</label>
              <input
                placeholder="ej: instalaciones-electricas"
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Título *</label>
              <input
                placeholder="Ej: Instalaciones Eléctricas"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Título corto (menú)</label>
              <input
                placeholder="Ej: Electricidad"
                value={form.short_title}
                onChange={(e) => setForm((f) => ({ ...f, short_title: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Icono</label>
              <select
                value={form.icon}
                onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value || 'none'} value={opt.value}>{opt.label}</option>
                ))}
              </select>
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
                id="active-serv"
                checked={!!form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked ? 1 : 0 }))}
                className="rounded border-steel-300"
              />
              <label htmlFor="active-serv" className="text-sm font-medium text-steel-600">Activo (visible en el sitio)</label>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Imagen (URL o subir)</label>
              <input
                placeholder="URL de la imagen"
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="cursor-pointer rounded border border-steel-300 bg-steel-50 px-3 py-2 text-sm hover:bg-steel-100">
                  {uploading ? 'Subiendo…' : 'Subir imagen'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setUploading(true);
                        setError('');
                        const fd = new FormData();
                        fd.append('file', f);
                        fetch('/api/admin/upload', {
                          method: 'POST',
                          headers: { Authorization: `Bearer ${getToken()}` },
                          body: fd,
                        })
                          .then((r) => r.json())
                          .then((data) => {
                            if (data.url) setForm((prev) => ({ ...prev, image_url: data.url }));
                            else setError(data.error || 'Error al subir');
                          })
                          .catch(() => setError('Error al subir.'))
                          .finally(() => setUploading(false));
                      }
                      e.target.value = '';
                    }}
                  />
                </label>
                {form.image_url && (
                  <a href={form.image_url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline">Ver imagen</a>
                )}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Descripción corta (tarjetas / listados)</label>
              <textarea
                placeholder="Una o dos líneas para la tarjeta en inicio y menú."
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                rows={2}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Descripción larga (página del servicio)</label>
              <textarea
                placeholder="Texto completo que se muestra en /servicios/[slug]. Puede ser varias líneas."
                value={form.long_description}
                onChange={(e) => setForm((f) => ({ ...f, long_description: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                rows={5}
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={saveEdit}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
            >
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
          <p className="p-8 text-center text-steel-500">No hay servicios. Cree uno desde el botón anterior.</p>
        ) : (
          <ul className="divide-y divide-steel-100">
            {list.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div>
                  <p className="font-medium text-primary">{s.title}</p>
                  <p className="text-sm text-steel-500">
                    {s.slug}
                    {s.short_title ? ` · ${s.short_title}` : ''}
                    {s.active ? '' : ' · (inactivo)'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(s)}
                    className="text-sm font-medium text-accent hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => doDelete(s.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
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
