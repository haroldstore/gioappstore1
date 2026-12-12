export async function readAll(env) {
  return JSON.parse((await env.GIO_KV.get('apps')) || '[]');
}
export async function writeAll(env, apps) {
  await env.GIO_KV.put('apps', JSON.stringify(apps));
}
const CATS = ['Verimlilik', 'Araçlar', 'Eğitim', 'Medya', 'Oyun', 'Diğer'];
export const slugify = (s) =>
  String(s).toLocaleLowerCase('tr-TR').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'uygulama';
export function clean(b) {
  return {
    title: String(b.title || '').trim().slice(0, 96),
    tagline: String(b.tagline || '').trim().slice(0, 180),
    description: String(b.description || '').trim().slice(0, 5000),
    category: CATS.includes(b.category) ? b.category : 'Diğer',
    version: String(b.version || '1.0.0').trim().slice(0, 32),
    downloadUrl: String(b.downloadUrl || '').trim().slice(0, 800),
    packageName: String(b.packageName || '').trim().slice(0, 120),
    packageSize: Math.max(0, Number(b.packageSize) || 0),
  };
}
// Herkese açık görünüm: indirme adresi gizli kalır
export const pub = ({ downloadUrl, ...rest }) => ({ ...rest, hasPackage: !!downloadUrl });
