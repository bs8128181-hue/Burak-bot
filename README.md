# BURAK BOT — yapay zekâ bağlantılı web sitesi

Bu paket, BURAK BOT arayüzünü Cloudflare Pages Functions + Workers AI ile çalıştırmak için hazırlanmıştır. At logosu kaldırılmıştır. Arayüzün `fetch('/api/chat')` isteği, `functions/api/chat.js` dosyasına gider.

## Önemli gerçek
Bu ZIP tek başına internette yayınlanmış bir site değildir. Yayınlama için bir hosting hesabı ve Workers AI erişimi gerekir. Bu sohbetten senin hesabına giriş yapıp senin adına yayınlama yapamam. Hesap şifreni veya doğrulama kodunu kimseyle paylaşma.

## Yayınlama (Cloudflare Pages)
1. Bir yetişkinin yardımıyla Cloudflare hesabı ve proje oluştur. Hizmetin yaş şartlarını ve güncel kullanım limitlerini kontrol et.
2. ZIP'i aç ve içindeki dosyaları bir Git deposuna koy.
3. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git üzerinden depoyu bağla.
4. Build ayarlarında:
   - Framework preset: None
   - Build command: boş
   - Build output directory: `public`
   - Root directory: proje kökü
5. Pages projesi açılınca Settings → Functions → Workers AI bindings bölümünden binding ekle:
   - Variable name: `AI`
   - AI binding: etkinleştir / hesabındaki Workers AI kaynağını seç
6. Yeniden deploy et.
7. Cloudflare'ın verdiği `https://...pages.dev` adresini aç. Artık soru gönderme isteği `/api/chat` fonksiyonuna gider.

## Model
Örnek model: `@cf/meta/llama-3.1-8b-instruct`. Model kullanılabilirliği, ücretsiz kota ve fiyatlandırma hesaba/bölgeye ve zamanla değişebilir. Tamamen sınırsız ücretsiz kullanım garantisi yoktur.

## Dosya yapısı
- `public/index.html` — web arayüzü
- `functions/api/chat.js` — sunucu tarafı AI endpoint'i

API anahtarı HTML içine konulmaz. Bu kurulumda Workers AI binding kullanılır; model çağrısı sunucu tarafında yapılır.
