import type { APIRoute } from 'astro';
import { ADMIN_EMAIL } from 'astro:env/server';
import { makeAuthClient } from '../../lib/supabase';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');

  const { data, error } = await makeAuthClient().auth.signInWithPassword({ email, password });

  // Nur das Konto aus ADMIN_EMAIL darf rein, auch wenn Supabase weitere Konten kennt.
  if (error || !data.session || data.user?.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return redirect('/login?fehler=1', 303);
  }

  const options = {
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax' as const,
    path: '/',
  };
  cookies.set('sb-access', data.session.access_token, options);
  cookies.set('sb-refresh', data.session.refresh_token, options);

  return redirect('/kontakte', 303);
};
