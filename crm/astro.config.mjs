import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';

// Alle Zugangsdaten kommen aus Umgebungsvariablen (siehe .env.example), nie aus dem Code.
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  env: {
    schema: {
      SUPABASE_URL: envField.string({ context: 'server', access: 'secret' }),
      SUPABASE_ANON_KEY: envField.string({ context: 'server', access: 'secret' }),
      SUPABASE_SERVICE_ROLE_KEY: envField.string({ context: 'server', access: 'secret' }),
      ADMIN_EMAIL: envField.string({ context: 'server', access: 'secret' }),
      ALLOWED_ORIGIN: envField.string({ context: 'server', access: 'secret' }),
    },
  },
});
