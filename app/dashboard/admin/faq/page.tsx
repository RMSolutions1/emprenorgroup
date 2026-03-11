'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/auth-client';

type FaqItem = {
  id: number;
  question: string;
  answer: string;
  order_index: number;
};

export default function AdminFaqPage() {
  const [list, setList] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [orderIndex, setOrderIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [showNew, setShowNew] = useState(false);

  function load() {
    const token = getToken();
    if (!token) return;
    setLoading(true);
    setError('');
    fetch('/api/admin/faq', { headers: { Authorization: `Bearer ${token}` } })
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

  function startEdit(item: FaqItem) {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
    setOrderIndex(item.order_index);
  }

  function cancelEdit() {
    setEditingId(null);
    setQuestion('');
    setAnswer('');
    setOrderIndex(0);
    setShowNew(false);
  }

  function saveEdit() {
    if (editingId == null && !showNew) return;
    const token = getToken();
    if (!token) return;
    setSaving(true);
    const body = { question: question.trim(), answer: answer.trim(), order_index: orderIndex };
    const url = showNew ? '/api/admin/faq' : `/api/admin/faq/${editingId}`;
    const method = showNew ? 'POST' : 'PATCH';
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
      .catch(() => setError('Error al guardar.'))
      .finally(() => setSaving(false));
  }

  function deleteItem(id: number) {
    if (!confirm('¿Eliminar esta pregunta?')) return;
    const token = getToken();
    if (!token) return;
    fetch(`/api/admin/faq/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        load();
        if (editingId === id) cancelEdit();
      })
      .catch(() => setError('Error al eliminar.'));
  }

  if (loading) {
    return <p className="text-steel-500">Cargando FAQ…</p>;
  }

  return (
    <div>
      <h1 className="heading-2">Preguntas frecuentes</h1>
      <p className="mt-2 text-steel-600">Edite las preguntas y respuestas que se muestran en el sitio.</p>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>
      )}

      <div className="mt-6 flex gap-4">
        <button
          type="button"
          onClick={() => {
            setShowNew(true);
            setEditingId(null);
            setQuestion('');
            setAnswer('');
            setOrderIndex(list.length);
          }}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
        >
          Nueva pregunta
        </button>
      </div>

      {(editingId !== null || showNew) && (
        <div className="mt-6 rounded-xl border border-steel-200 bg-white p-6">
          <h3 className="font-semibold text-primary">{showNew ? 'Nueva pregunta' : 'Editar'}</h3>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-steel-600">Pregunta</label>
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="mt-1 w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-steel-600">Respuesta</label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-steel-600">Orden</label>
              <input
                type="number"
                min={0}
                value={orderIndex}
                onChange={(e) => setOrderIndex(Number(e.target.value) || 0)}
                className="mt-1 w-24 rounded border border-steel-300 px-3 py-2"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={saveEdit}
                disabled={saving || !question.trim() || !answer.trim()}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {saving ? 'Guardando…' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg border border-steel-300 px-4 py-2 text-sm font-medium text-steel-700"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-xl border border-steel-200 bg-white">
        {list.length === 0 && !showNew ? (
          <p className="p-8 text-center text-steel-500">No hay preguntas. Agregue una desde el panel.</p>
        ) : (
          <ul className="divide-y divide-steel-100">
            {list.map((item) => (
              <li key={item.id} className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-primary">{item.question}</p>
                    <p className="mt-1 text-sm text-steel-600 line-clamp-2">{item.answer}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded-lg border border-steel-300 px-3 py-1.5 text-sm font-medium text-steel-700 hover:bg-steel-50"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
