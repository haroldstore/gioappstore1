import { json, isAdmin } from '../../../_lib.js';
import { readAll, writeAll, clean } from '../../../_store.js';

export async function onRequestPatch({ request, env, params }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const apps = await readAll(env);
  const a = apps.find((x) => x.id === params.id);
  if (!a) return json({ error: 'Bulunamadı' }, 404);
  const d = clean(await request.json());
  if (!d.downloadUrl) delete d.downloadUrl; // boşsa mevcut paket kalsın
  if (!d.packageName) delete d.packageName;
  if (!d.packageSize) delete d.packageSize;
  Object.assign(a, d, { updatedAt: Date.now() });
  await writeAll(env, apps);
  return json({ app: a });
}

export async function onRequestDelete({ request, env, params }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  await writeAll(env, (await readAll(env)).filter((x) => x.id !== params.id));
  return json({ ok: true });
}
