import { defineMiddleware } from 'astro:middleware';
import { ADMIN_EMAIL } from 'astro:env/server';
import { makeAuthClient } from './lib/supabase';

// Diese Pfade sind ohne Login erreichbar.
const PUBLIC = ['/login', '/api/login', '/api/anfrage'];

const cookieOptions = {
  httpOnly: true,
  secure: import.meta.env.PROD,
  sameSite: 'lax' as const,
  path: '/',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  if (PUBLIC.includes(pathname)) return next();

  const access = context.cookies.get('sb-access')?.value;
  const refresh = context.cookies.get('sb-refresh')?.value;

  let email: string | undefined;

  if (access) {
    const { data } = await makeAuthClient().auth.getUser(access);
    email = data.user?.email;
  }

  if (!email && refresh) {
    const { data } = await makeAuthClient().auth.refreshSession({ refresh_token: refresh });
    if (data.session) {
      context.cookies.set('sb-access', data.session.access_token, cookieOptions);
      context.cookies.set('sb-refresh', data.session.refresh_token, cookieOptions);
      email = data.user?.email;
    }
  }

  if (!email || email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return context.redirect('/login');
  }

  return next();
});
