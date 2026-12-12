import { readAll, writeAll } from '../../../_store.js';

export async function onRequestGet({ env, params, request }) {
  const apps = await readAll(env);
  const a = apps.find((x) => x.slug === params.slug && x.status === 'published');
  if (!a || !a.downloadUrl) return new Response('Paket bulunamadı', { status: 404 });
  a.downloadCount = (a.downloadCount || 0) + 1;
  await writeAll(env, apps);
  return Response.redirect(new URL(a.downloadUrl, request.url).toString(), 302);
}
