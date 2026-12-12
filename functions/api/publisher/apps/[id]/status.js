import { json, isAdmin } from '../../../../_lib.js';
import { readAll, writeAll } from '../../../../_store.js';

export async function onRequestPatch({ request, env, params }) {
  if (!(await isAdmin(request, env))) return json({ error: 'Yetkisiz' }, 401);
  const apps = await readAll(env);
  const a = apps.find((x) => x.id === params.id);
  if (!a) return json({ error: 'Bulunamadı' }, 404);
  const { published } = await request.json();
  a.status = published ? 'published' : 'draft';
  a.updatedAt = Date.now();
  await writeAll(env, apps);
  return json({ app: a });
}
