import { createClient } from '@supabase/supabase-js';
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
} from 'astro:env/server';

const options = { auth: { persistSession: false, autoRefreshToken: false } };

// Nur für Login und Token-Prüfung (anon key). Pro Aufruf ein frischer Client,
// damit keine Sitzung zwischen Anfragen im Speicher hängen bleibt.
export const makeAuthClient = () => createClient(SUPABASE_URL, SUPABASE_ANON_KEY, options);

// Für alle Datenbankzugriffe. Läuft nur auf dem Server, nach der Login-Prüfung.
export const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, options);

export const STATUS = ['neu', 'kontaktiert', 'termin', 'kunde'] as const;
export type Status = (typeof STATUS)[number];

export const STATUS_LABEL: Record<Status, string> = {
  neu: 'Neu',
  kontaktiert: 'Kontaktiert',
  termin: 'Termin',
  kunde: 'Kunde',
};

export const isStatus = (v: unknown): v is Status =>
  typeof v === 'string' && (STATUS as readonly string[]).includes(v);

export const isUuid = (v: unknown): v is string =>
  typeof v === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
