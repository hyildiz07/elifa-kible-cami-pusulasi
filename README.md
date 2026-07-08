# Elifa Kıble & Cami Pusulası

Public-safe GitHub/Netlify paketi.

Bu paket, ELIFA Platform'un Kıble yönü ve yakındaki camiler uygulamasının **GitHub'a yüklenebilir temiz sürümüdür**.

## İçerik

- `index.html` — uygulama arayüzü
- `netlify.toml` — Netlify yapılandırması
- `_redirects` — Netlify routing
- `netlify/functions/nearby-mosques.mjs` — Google Places API proxy fonksiyonu
- `.gitignore` — key/AAB/APK koruması
- `SECURITY.md` — güvenlik standardı

## API key güvenliği

Google Places API anahtarı artık `index.html` içinde değildir.

Netlify'de şu environment variable eklenmelidir:

```text
GOOGLE_PLACES_API_KEY=BURAYA_GOOGLE_PLACES_API_KEY
```

Netlify yolu:

```text
Site settings → Environment variables → Add variable
```

## GitHub'a konmayacak dosyalar

```text
*.keystore
*.jks
*.p12
*.pem
*.aab
*.apk
keystore-base64.txt
signing-key-info.txt
.env
```

## Yayın

Netlify ayarları:

```text
Build command: boş
Publish directory: .
Functions directory: netlify/functions
```

## Not

Bu repo public yapılabilir şekilde temizlenmiştir; yine de gerçek Play Store AAB ve signing key dosyaları yalnızca Drive/kasa içinde tutulmalıdır.
