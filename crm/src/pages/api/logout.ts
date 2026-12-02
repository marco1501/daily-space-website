import type { APIRoute } from 'astro';

export const POST: APIRoute = ({ cookies, redirect }) => {
  cookies.delete('sb-access', { path: '/' });
  cookies.delete('sb-refresh', { path: '/' });
  return redirect('/login', 303);
};
