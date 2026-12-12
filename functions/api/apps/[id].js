import { json, isAdmin } from '../../_lib.js';
import { clean, readAll } from '../apps.js';

export async function onRequestPut({ request, env, params }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const apps = await readAll(env);
  const i = apps.findIndex((a) => a.id === params.id);
  if (i < 0) return json({ error: 'Bulunamadı' }, 404);
  apps[i] = { ...apps[i], ...clean(await request.json()), updatedAt: Date.now() };
  await env.GIO_KV.put('apps', JSON.stringify(apps));
  return json(apps[i]);
}

export async function onRequestDelete({ request, env, params }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const apps = (await readAll(env)).filter((a) => a.id !== params.id);
  await env.GIO_KV.put('apps', JSON.stringify(apps));
  return json({ ok: true });
}

// Herkese açık: indirme sayacı
export async function onRequestPost({ env, params }) {
  const apps = await readAll(env);
  const a = apps.find((x) => x.id === params.id);
  if (!a) return json({ error: 'Bulunamadı' }, 404);
  a.downloads = (a.downloads || 0) + 1;
  await env.GIO_KV.put('apps', JSON.stringify(apps));
  return json({ downloads: a.downloads });
}
