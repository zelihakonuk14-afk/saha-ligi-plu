# Saha Ligi Plus Online

Bu paket, mevcut Saha Ligi Plus HTML oyununu korur ve eski Claude oda servisi yerine kendi WebSocket oda sunucusunu kullanır. Sunucu aynı odada en fazla iki oyuncuya izin verir; oda kurma/katılma ve maç durumu senkronizasyonu oyunun mevcut online koduyla çalışır.

## Önemli
- ZIP tek başına internette sunucu çalıştırmaz. `server.js` dosyasını Node.js 20+ destekleyen bir sunucu barındırma hizmetine (ör. Render gibi) dağıtmalısın.
- Sunucu dağıtılınca sana HTTPS adresi verilir. Oyundaki Sunucu adresi alanına bunun `wss://` ile başlayan WebSocket adresini gir. Birçok platformda adres `wss://SENIN-ADRESIN` olur; platformun WebSocket yönergesini kontrol et.
- Sunucu ücretsiz katmanda uykuya geçebilir; o zaman yeniden uyanmasını beklemek gerekebilir.

## Sunucuyu çalıştırma (bilgisayarda test)
1. Node.js 20 veya üstünü kur.
2. Bu klasörde `npm install` çalıştır.
3. `npm start` çalıştır. Sunucu 3000 portunda açılır.
4. Aynı Wi-Fi ağındaki cihazlarda test için oyun ekranına `ws://BILGISAYARIN-YEREL-IP-ADRESI:3000` girilebilir. Telefonun internetinden erişim için herkese açık HTTPS/WSS barındırma gerekir.

## Telefonda kullanma
1. İki telefonda da aynı `index.html` oyununu aç.
2. Online > Sunucu adresi alanına dağıttığın `wss://...` adresini yazıp **Sunucu adresini kaydet**.
3. Birinci telefonda **Oda kur**; ekranda çıkan kodu ikinci telefona ver.
4. İkinci telefonda aynı sunucu adresini kaydet, kodu yaz ve **Katıl**.
5. Kurucu rakip geldiğinde **Maçı başlat** düğmesine basar.

## Güvenlik ve sınırlar
Bu temel oda sunucusu kimlik doğrulaması veya kalıcı oda kaydı sağlamaz; oda kodunu yalnızca arkadaşınla paylaş. Sunucuyu herkese açık yayımlarken barındırma sağlayıcısının erişim ve kullanım sınırlarını uygula.
