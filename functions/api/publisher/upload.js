import { json, isAdmin } from '../../_lib.js';

// Ham dosya PUT edilir. ?name=dosya.exe  (Pages Functions ücretsiz planda ~100 MB gövde sınırı vardır)
export async function onRequestPut({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  if (!env.GIO_FILES) return json({ error: 'Dosya depolama (R2) bağlı değil. İndirme bağlantısı girin.' }, 400);
  const name = (new URL(request.url).searchParams.get('name') || 'paket').replace(/[^\w.\-]+/g, '_').slice(0, 100);
  const key = Date.now().toString(36) + '-' + name;
  await env.GIO_FILES.put(key, request.body, {
    httpMetadata: { contentType: request.headers.get('content-type') || 'application/octet-stream' },
  });
  return json({ url: '/files/' + key, name, size: Number(request.headers.get('content-length')) || 0 });
}
