export async function onRequestGet({ env, params }) {
  if (!env.GIO_FILES) return new Response('Yok', { status: 404 });
  const key = [].concat(params.path || []).join('/');
  const o = await env.GIO_FILES.get(key);
  if (!o) return new Response('Bulunamadı', { status: 404 });
  const h = new Headers();
  o.writeHttpMetadata(h);
  h.set('cache-control', 'public, max-age=31536000, immutable');
  if (/\.apk$/i.test(key)) h.set('content-disposition', 'attachment; filename="' + key.replace(/^[^-]+-/, '') + '"');
  return new Response(o.body, { headers: h });
}
