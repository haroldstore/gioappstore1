import { json } from '../../_lib.js';
import { readAll, pub } from '../../_store.js';

export async function onRequestGet({ env, params }) {
  const a = (await readAll(env)).find((x) => x.slug === params.slug && x.status === 'published');
  return a ? json({ app: pub(a) }) : json({ error: 'Bulunamadı' }, 404);
}
