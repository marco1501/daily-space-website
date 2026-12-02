import type { APIRoute } from 'astro';
import { db, isUuid } from '../../lib/supabase';

// Fügt einer Kontaktakte eine Notiz hinzu. Login wird in der Middleware geprüft.
export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const id = form.get('id');
  const body = String(form.get('body') ?? '').trim();

  if (!isUuid(id) || body.length < 1 || body.length > 5000) {
    return new Response('Ungültige Eingabe.', { status: 400 });
  }

  const { error } = await db.from('notes').insert({ contact_id: id, body });
  if (error) {
    console.error('Notiz fehlgeschlagen', error.code);
    return new Response('Das hat nicht geklappt.', { status: 500 });
  }

  return redirect(`/kontakte/${id}`, 303);
};
