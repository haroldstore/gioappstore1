import { json, isAdmin } from '../_lib.js';

// Yönetici dosya yükleme (R2). ?name=dosya.apk  gövde = ham dosya
export async function onRequestPut({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  if (!env.GIO_FILES) return json({ error: 'R2 bağlı değil. Bağlantı adresi (URL) kullanın.' }, 400);
  const name = (new URL(request.url).searchParams.get('name') || 'dosya').replace(/[^\w.\-]+/g, '_').slice(0, 100);
  const key = Date.now().toString(36) + '-' + name;
  await env.GIO_FILES.put(key, request.body, {
    httpMetadata: { contentType: request.headers.get('content-type') || 'application/octet-stream' },
  });
  return json({ url: '/files/' + key });
}
