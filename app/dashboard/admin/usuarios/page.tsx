'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/auth-client';

type User = {
  id: number;
  email: string;
  full_name: string;
  role_id: number;
  role_slug: string;
  role_name: string;
  phone: string | null;
  company_name: string | null;
  active: number;
  created_at: string;
};

const ROLES = [
  { id: 1, slug: 'cliente', name: 'Cliente' },
  { id: 2, slug: 'proveedor', name: 'Proveedor' },
  { id: 3, slug: 'empleado', name: 'Empleado' },
  { id: 4, slug: 'empresa', name: 'Empresa' },
  { id: 5, slug: 'administracion', name: 'Administración' },
];

export default function AdminUsuariosPage() {
  const [list, setList] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    phone: '',
    company_name: '',
    role_id: 5,
    active: 1,
    new_password: '',
  });
  const [newForm, setNewForm] = useState({
    email: '',
    password: '',
    full_name: '',
    role_id: 1,
    phone: '',
    company_name: '',
  });
  const [saving, setSaving] = useState(false);

  function load() {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    setError('');
    fetch('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } })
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

  function openEdit(u: User) {
    setEditingId(u.id);
    setEditForm({
      full_name: u.full_name || '',
      phone: u.phone || '',
      company_name: u.company_name || '',
      role_id: u.role_id,
      active: u.active,
      new_password: '',
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm((f) => ({ ...f, new_password: '' }));
  }

  function cancelNew() {
    setShowNew(false);
    setNewForm({ email: '', password: '', full_name: '', role_id: 1, phone: '', company_name: '' });
  }

  function saveEdit() {
    if (editingId == null) return;
    const token = getToken();
    if (!token) return;
    setSaving(true);
    setError('');
    const body: Record<string, unknown> = {
      full_name: editForm.full_name.trim(),
      phone: editForm.phone.trim() || null,
      company_name: editForm.company_name.trim() || null,
      role_id: editForm.role_id,
      active: editForm.active,
    };
    if (editForm.new_password.trim().length >= 6) {
      body.password = editForm.new_password;
    }
    fetch(`/api/admin/users/${editingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
      .then((res) => {
        if (!res.ok) return res.json().then((d) => { throw new Error(d.error || 'Error'); });
        load();
        cancelEdit();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Error al guardar.'))
      .finally(() => setSaving(false));
  }

  function createUser() {
    const token = getToken();
    if (!token) return;
    if (!newForm.email.trim()) {
      setError('El email es obligatorio.');
      return;
    }
    if (newForm.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    setSaving(true);
    setError('');
    fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        email: newForm.email.trim().toLowerCase(),
        password: newForm.password,
        full_name: newForm.full_name.trim() || undefined,
        role_id: newForm.role_id,
        phone: newForm.phone.trim() || undefined,
        company_name: newForm.company_name.trim() || undefined,
      }),
    })
      .then((res) => {
        if (!res.ok) return res.json().then((d) => { throw new Error(d.error || 'Error'); });
        load();
        cancelNew();
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Error al crear usuario.'))
      .finally(() => setSaving(false));
  }

  if (loading) return <p className="text-steel-500">Cargando usuarios…</p>;

  return (
    <div>
      <h1 className="heading-2">Usuarios</h1>
      <p className="mt-2 text-steel-600">
        Cree nuevos usuarios y edite nombre, teléfono, empresa, rol y estado. Opcionalmente cambie la contraseña.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>
      )}

      <button
        type="button"
        onClick={() => setShowNew(true)}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
      >
        Nuevo usuario
      </button>

      {showNew && (
        <div className="mt-6 rounded-xl border border-steel-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-primary">Crear usuario</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Email *</label>
              <input
                type="email"
                value={newForm.email}
                onChange={(e) => setNewForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="usuario@ejemplo.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Contraseña * (mín. 6)</label>
              <input
                type="password"
                value={newForm.password}
                onChange={(e) => setNewForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Nombre completo</label>
              <input
                value={newForm.full_name}
                onChange={(e) => setNewForm((f) => ({ ...f, full_name: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="Juan Pérez"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Rol</label>
              <select
                value={newForm.role_id}
                onChange={(e) => setNewForm((f) => ({ ...f, role_id: parseInt(e.target.value, 10) }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
              >
                {ROLES.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-steel-600">Teléfono</label>
              <input
                value={newForm.phone}
                onChange={(e) => setNewForm((f) => ({ ...f, phone: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="+54 9 11 1234-5678"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-steel-600">Empresa</label>
              <input
                value={newForm.company_name}
                onChange={(e) => setNewForm((f) => ({ ...f, company_name: e.target.value }))}
                className="w-full rounded border border-steel-300 px-3 py-2"
                placeholder="Nombre de la empresa"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={createUser}
              disabled={saving}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            >
              {saving ? 'Creando…' : 'Crear usuario'}
            </button>
            <button type="button" onClick={cancelNew} className="rounded-lg border border-steel-300 px-4 py-2 text-sm">
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-steel-200 bg-white">
        {list.length === 0 ? (
          <p className="p-8 text-center text-steel-500">No hay usuarios. Cree uno desde el botón anterior.</p>
        ) : (
          <ul className="divide-y divide-steel-100">
            {list.map((u) => (
              <li key={u.id} className="p-4">
                {editingId === u.id ? (
                  <div className="space-y-4">
                    <p className="font-medium text-primary">{u.email}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-sm font-medium text-steel-600">Nombre completo</label>
                        <input
                          value={editForm.full_name}
                          onChange={(e) => setEditForm((f) => ({ ...f, full_name: e.target.value }))}
                          className="w-full rounded border border-steel-300 px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-steel-600">Teléfono</label>
                        <input
                          value={editForm.phone}
                          onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
                          className="w-full rounded border border-steel-300 px-3 py-2"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-steel-600">Empresa</label>
                        <input
                          value={editForm.company_name}
                          onChange={(e) => setEditForm((f) => ({ ...f, company_name: e.target.value }))}
                          className="w-full rounded border border-steel-300 px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-steel-600">Rol</label>
                        <select
                          value={editForm.role_id}
                          onChange={(e) => setEditForm((f) => ({ ...f, role_id: parseInt(e.target.value, 10) }))}
                          className="w-full rounded border border-steel-300 px-3 py-2"
                        >
                          {ROLES.map((r) => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-steel-600">Activo</label>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={!!editForm.active}
                            onChange={(e) => setEditForm((f) => ({ ...f, active: e.target.checked ? 1 : 0 }))}
                          />
                          Usuario activo
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-steel-600">Nueva contraseña (opcional)</label>
                        <input
                          type="password"
                          value={editForm.new_password}
                          onChange={(e) => setEditForm((f) => ({ ...f, new_password: e.target.value }))}
                          className="w-full rounded border border-steel-300 px-3 py-2"
                          placeholder="Dejar en blanco para no cambiar"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={saveEdit}
                        disabled={saving}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                      >
                        {saving ? 'Guardando…' : 'Guardar'}
                      </button>
                      <button type="button" onClick={cancelEdit} className="rounded-lg border border-steel-300 px-4 py-2 text-sm">
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-primary">{u.email}</p>
                      <p className="text-sm text-steel-500">
                        {u.full_name || '—'} · {u.role_name}
                        {u.phone ? ` · ${u.phone}` : ''}
                        {u.company_name ? ` · ${u.company_name}` : ''}
                        {u.active ? '' : ' · (inactivo)'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEdit(u)}
                      className="text-sm font-medium text-accent hover:underline"
                    >
                      Editar
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
