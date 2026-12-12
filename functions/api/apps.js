import { json } from '../_lib.js';
import { readAll, pub } from '../_store.js';

export async function onRequestGet({ env }) {
  if (!env.GIO_KV) return json({ error: 'KV bağlı değil' }, 500);
  const apps = (await readAll(env)).filter((a) => a.status === 'published');
  return json({ apps: apps.map(pub) }, 200, { 'cache-control': 'no-store' });
}
