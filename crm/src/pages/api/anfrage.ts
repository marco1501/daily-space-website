import type { APIRoute } from 'astro';
import { ALLOWED_ORIGIN } from 'astro:env/server';
import { db } from '../../lib/supabase';

// Formular-Endpunkt für die Website: POST /api/anfrage
// Erwartet JSON (per fetch): { email, consent: true, source?, hp? }
// `hp` ist ein verstecktes Spamfeld und muss leer bleiben.

const origin = ALLOWED_ORIGIN.replace(/\/+$/, '');

const corsHeaders = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  Vary: 'Origin',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const OPTIONS: APIRoute = ({ request }) =>
  request.headers.get('origin') === origin
    ? new Response(null, { status: 204, headers: corsHeaders })
    : new Response(null, { status: 403 });

export const POST: APIRoute = async ({ request }) => {
  if (request.headers.get('origin') !== origin) {
    return json({ ok: false, error: 'Nicht erlaubt.' }, 403);
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Ungültige Anfrage.' }, 400);
  }

  // Spam: Bots füllen das versteckte Feld. Wir tun so, als wäre alles gut.
  if (typeof data.hp === 'string' && data.hp !== '') return json({ ok: true });

  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  if (!EMAIL.test(email) || email.length > 254) {
    return json({ ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse an.' }, 400);
  }

  if (data.consent !== true) {
    return json({ ok: false, error: 'Bitte stimme dem Hinweis zu.' }, 400);
  }

  const rawSource = typeof data.source === 'string' ? data.source : '';
  const source = rawSource.replace(/[^a-z0-9_-]/gi, '').slice(0, 50) || 'website';

  const { error } = await db
    .from('contacts')
    .insert({ email, source, consent_at: new Date().toISOString() });

  // 23505 = E-Mail gibt es schon. Wir antworten gleich, damit niemand Adressen abfragen kann.
  if (error && error.code !== '23505') {
    console.error('Insert fehlgeschlagen', error.code);
    return json({ ok: false, error: 'Das hat nicht geklappt. Bitte versuche es später noch einmal.' }, 500);
  }

  return json({ ok: true });
};
