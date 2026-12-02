import type { APIRoute } from 'astro';
import { db, isStatus, isUuid } from '../../lib/supabase';

// Setzt den Status eines Kontakts. Login wird in der Middleware geprüft.
export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const id = form.get('id');
  const status = form.get('status');
  const back = form.get('back') === 'detail' ? `/kontakte/${id}` : '/kontakte';

  if (!isUuid(id) || !isStatus(status)) {
    return new Response('Ungültige Eingabe.', { status: 400 });
  }

  const { error } = await db.from('contacts').update({ status }).eq('id', id);
  if (error) {
    console.error('Status-Update fehlgeschlagen', error.code);
    return new Response('Das hat nicht geklappt.', { status: 500 });
  }

  return redirect(back, 303);
};
