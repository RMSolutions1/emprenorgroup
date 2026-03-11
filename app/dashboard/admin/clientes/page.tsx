'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/auth-client';

type Client = {
  id: number;
  name: string;
  logo_url: string | null;
  order_index: number;
  active: number;
};

export default function AdminClientesPage() {
  const [list, setList] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ name: '', logo_url: '', order_index: 0, active: 1 });
  const [uploading, setUploading] = useState(false);

  function load() {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    setError('');
    fetch('/api/admin/clients', { headers: { Authorization: `Bearer ${token}` } })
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

  function openEdit(c: Client) {
    setEditingId(c.id);
    setForm({
      name: c.name,
      logo_url: c.logo_url || '',
      order_index: c.order_index,
      active: c.active,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setShowNew(false);
  }

  function saveEdit() {
    const token = getToken();
    if (!token) return;
    if (!form.name.trim()) {
      setError('El nombre es obligatorio.');
      return;
    }
    setError('');
    const url = editingId ? `/api/admin/clients/${editingId}` : '/api/admin/clients';
    const method = editingId ? 'PATCH' : 'POST';
    const body = {
      name: form.name.trim(),
      logo_url: form.logo_url.trim() || null,
      order_index: form.order_index,
      active: form.active,
    };
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error || `Error ${res.status}`);
        }
        load();
        cancelEdit();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Error al guardar.'));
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
      setForm((f) => ({ ...f, logo_url: data.url }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al subir.');
    } finally {
      setUploading(false);
    }
  }

  function doDelete(id: number) {
    if (!confirm('¿Eliminar este cliente?')) return;
    const token = getToken();
    if (!token) return;
    fetch(`/api/admin/clients/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) load();
        else setError('Error al eliminar.');
      })
      .catch(() => setError('Error al eliminar.'));
  }

  if (loading) return <p className="text-steel-500">Cargando clientes…</p>;

  return (
    <div>
      <h1 className="heading-2">Clientes / Logos</h1>
      <p className="mt-2 text-steel-600">
        Agregue y edite los clientes que se muestran en la sección &quot;Clientes que confían en nosotros&quot; de la página de inicio. Puede subir un logo (imagen) o dejar solo el nombre.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>
      )}
      <button
        type="button"
        onClick={() => {
          setShowNew(true);
          setForm({ name: '', logo_url: '', order_index: list.length, active: 1 });
        }}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
      >
        Nuevo cliente
      </button>

      {(showNew || editingId) && (
        <div className="mt-6 rounded-xl border border-steel-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-primary">
            {editingId ? 'Editar cliente' : 'Nuevo cliente'}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Nombre *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="Ej: YPF"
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
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">URL del logo (o subir imagen)</label>
              <input
                value={form.logo_url}
                onChange={(e) => setForm((f) => ({ ...f, logo_url: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="https://… o deje vacío para mostrar solo el nombre"
              />
              <div className="mt-2 flex items-center gap-2">
                <label className="cursor-pointer rounded border border-steel-300 bg-steel-50 px-3 py-2 text-sm hover:bg-steel-100">
                  {uploading ? 'Subiendo…' : 'Subir imagen'}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImage(f);
                      e.target.value = '';
                    }}
                  />
                </label>
                {form.logo_url && (
                  <a href={form.logo_url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline">
                    Ver imagen
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                id="active-cli"
                checked={!!form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked ? 1 : 0 }))}
                className="rounded border-steel-300"
              />
              <label htmlFor="active-cli" className="text-sm font-medium text-steel-600">Activo (visible en la web)</label>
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
          <p className="p-8 text-center text-steel-500">No hay clientes. Agregue uno desde el botón anterior.</p>
        ) : (
          <ul className="divide-y divide-steel-100">
            {list.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-4">
                  {c.logo_url ? (
                    <img src={c.logo_url} alt={c.name} className="h-12 w-auto max-w-[120px] object-contain" />
                  ) : (
                    <span className="flex h-12 items-center justify-center rounded bg-steel-100 px-4 text-sm font-medium text-steel-600">
                      Sin logo
                    </span>
                  )}
                  <div>
                    <p className="font-medium text-primary">{c.name}</p>
                    <p className="text-sm text-steel-500">Orden: {c.order_index}{c.active ? '' : ' · (inactivo)'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => openEdit(c)} className="text-sm font-medium text-accent hover:underline">
                    Editar
                  </button>
                  <button type="button" onClick={() => doDelete(c.id)} className="text-sm text-red-600 hover:underline">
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
