import { json, isAdmin } from '../_lib.js';

const clean = (b) => ({
  name: String(b.name || '').slice(0, 80),
  tagline: String(b.tagline || '').slice(0, 140),
  description: String(b.description || '').slice(0, 4000),
  category: String(b.category || 'Diğer').slice(0, 40),
  version: String(b.version || '1.0').slice(0, 20),
  platform: String(b.platform || 'Android').slice(0, 30),
  size: String(b.size || '').slice(0, 20),
  icon: String(b.icon || '').slice(0, 500),
  screenshots: (Array.isArray(b.screenshots) ? b.screenshots : []).slice(0, 8).map((s) => String(s).slice(0, 500)),
  downloadUrl: String(b.downloadUrl || '').slice(0, 800),
  published: b.published !== false,
});

async function readAll(env) {
  return JSON.parse((await env.GIO_KV.get('apps')) || '[]');
}

export async function onRequestGet({ request, env }) {
  if (!env.GIO_KV) return json({ error: 'KV bağlı değil' }, 500);
  const admin = await isAdmin(request, env);
  const apps = await readAll(env);
  return json(admin ? apps : apps.filter((a) => a.published));
}

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const b = await request.json();
  const data = clean(b);
  if (!data.name) return json({ error: 'Uygulama adı gerekli' }, 400);
  const apps = await readAll(env);
  const app = { id: crypto.randomUUID().slice(0, 8), downloads: 0, createdAt: Date.now(), ...data };
  apps.unshift(app);
  await env.GIO_KV.put('apps', JSON.stringify(apps));
  return json(app, 201);
}
export { clean, readAll };
