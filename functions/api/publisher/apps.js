import { json, isAdmin } from '../../_lib.js';
import { readAll, writeAll, clean, slugify } from '../../_store.js';

export async function onRequestGet({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  return json({ apps: await readAll(env) });
}

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const data = clean(await request.json());
  if (!data.title || !data.tagline || !data.description) return json({ error: 'Ad, kısa açıklama ve açıklama gerekli.' }, 400);
  if (!data.downloadUrl) return json({ error: 'Paket yükleyin ya da indirme bağlantısı girin.' }, 400);
  const apps = await readAll(env);
  let slug = slugify(data.title), n = 2;
  while (apps.some((a) => a.slug === slug)) slug = slugify(data.title) + '-' + n++;
  const app = { id: crypto.randomUUID().slice(0, 8), slug, downloadCount: 0, status: 'draft', createdAt: Date.now(), updatedAt: Date.now(), ...data };
  apps.unshift(app);
  await writeAll(env, apps);
  return json({ app }, 201);
}
