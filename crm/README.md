# Mini-CRM · project.labs

Kleine Web-App (Astro, serverseitig) mit Supabase. Läuft getrennt von der statischen Website.

## Einrichten

1. Bei [supabase.com](https://supabase.com) ein Projekt anlegen (Free-Tier).
2. Im **SQL Editor** den Inhalt von `supabase/schema.sql` einmal ausführen.
3. Unter **Authentication > Users** dein eigenes Konto anlegen (E-Mail + Passwort). Unter **Authentication > Sign In / Providers** die Registrierung neuer Nutzer ausschalten.
4. `.env.example` nach `.env` kopieren und die Werte aus **Project Settings > API** eintragen. Die `.env` nie committen.
5. `npm install`, dann `npm run dev` (läuft auf http://localhost:4322).

## Formular-Endpunkt für die Website

`POST /api/anfrage` mit JSON, aufgerufen per `fetch` von der Domain aus `ALLOWED_ORIGIN`:

```js
fetch('https://<crm-domain>/api/anfrage', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, consent: true, source: 'warteliste', hp: '' }),
});
```

`hp` ist ein verstecktes Feld im Formular. Es bleibt leer, Bots füllen es aus.

## Seiten

- `/login` Anmeldung (nur das Konto aus `ADMIN_EMAIL`)
- `/kontakte` Liste mit Status-Filter und Status-Auswahl
- `/kontakte/[id]` Kontaktakte mit datierten Notizen

## Deployment (Vercel)

Zweites Vercel-Projekt auf dasselbe Repo, **Root Directory:** `crm`. Die fünf Variablen aus `.env.example` unter Settings > Environment Variables eintragen.

## Nicht enthalten

Versand von Bestätigungsmails (Double-Opt-In), Rate-Limit am Endpunkt, mehrere Nutzer, Export.
