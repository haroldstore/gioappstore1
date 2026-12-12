import { json, makeToken, safeEqual } from '../_lib.js';

// Şifre koda yazılmaz: Cloudflare panelinde gizli "ADMIN_PASSWORD" değişkeni olarak tutulur.
export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) return json({ error: 'Sunucuda ADMIN_PASSWORD tanımlı değil.' }, 500);
  // Kaba kuvvet engeli: IP başına dakikada 5 deneme
  if (env.GIO_KV) {
    const ip = request.headers.get('cf-connecting-ip') || 'x';
    const key = 'rl:' + ip;
    const n = Number((await env.GIO_KV.get(key)) || 0);
    if (n >= 5) return json({ error: 'Çok fazla deneme. Biraz bekleyin.' }, 429);
    await env.GIO_KV.put(key, String(n + 1), { expirationTtl: 60 });
  }
  let body = {};
  try { body = await request.json(); } catch {}
  if (!(await safeEqual(body.password || '', env.ADMIN_PASSWORD))) return json({ error: 'Şifre yanlış.' }, 401);
  return json({ token: await makeToken(env) });
}
