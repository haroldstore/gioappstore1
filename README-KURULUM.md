# GioAppStore – Kurulum (ücretsiz, ~10 dk)

Cloudflare Pages kullanır: ücretsiz, Google'da aranabilir, SSL dahil.

1. https://dash.cloudflare.com → ücretsiz hesap aç.
2. Workers & Pages → Create → Pages → "Upload assets" → proje adı: `gioappstore`
   → bu klasörün ZIP'ini yükle (public + functions klasörleri) → Deploy.
   (Adres: gioappstore.pages.dev hemen çalışır.)
3. Storage → KV → "Create namespace" (ad: GIO_KV).
   Pages projesi → Settings → Bindings → KV namespace → Variable name: `GIO_KV`.
4. Settings → Variables and Secrets → ekle (tür: Secret):
   `ADMIN_PASSWORD` = yönetici şifren   (kodda yok, kimse göremez)
   `SESSION_SECRET` = rastgele uzun bir yazı
5. (İsteğe bağlı, APK doğrudan yüklemek için) R2 → bucket oluştur → Pages Bindings → R2 → `GIO_FILES`.
   R2 olmadan da GitHub Releases / Drive bağlantısı yapıştırabilirsin.
6. Bindings/Secret ekledikten sonra Deployments → yeniden deploy et.
7. Yönetici paneli: https://SİTEN/admin

## Domain
`gioappsstore.com` ücretsiz alınamaz (yıllık ~10 USD, Cloudflare Registrar'dan maliyetine).
Ücretsiz seçenek: `gioappstore.pages.dev`. Alırsan: Pages → Custom domains → ekle.
Alınca index.html, robots.txt ve sitemap.xml içindeki gioappsstore.pages.dev adresini yeni domaininle değiştir.

Şifreyi değiştirmek için sadece ADMIN_PASSWORD'ü değiştirip yeniden deploy et.
