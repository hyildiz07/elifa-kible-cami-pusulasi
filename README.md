# ELIFA Kıble & Cami Pusulası

ELIFA Platform için geliştirilen Kıble yönü ve yakın cami bulma PWA/TWA uygulaması.

Bu public-safe sürümde Google API key doğrudan `index.html` içinde tutulmaz. Yakındaki cami araması Netlify Function üzerinden yapılır.

## Özellikler

- Kıble yönü gösterimi
- Yakındaki camileri bulma
- Mobil uyumlu arayüz
- Netlify deploy desteği
- Google Places API key public repo içinde tutulmaz

## Netlify environment variable

Google Places API key Netlify üzerinde şu environment variable ile saklanmalıdır:

```text
GOOGLE_PLACES_API_KEY
```

Netlify yolu:

```text
Site settings → Environment variables → Add variable
```

## Dosya yapısı

```text
.
├── index.html
├── netlify.toml
├── _redirects
├── netlify/functions/nearby-mosques.mjs
├── README.md
├── SECURITY.md
└── .gitignore
```

## Güvenlik

Bu repoya aşağıdaki dosyalar yüklenmez:

```text
*.keystore
*.jks
*.aab
*.apk
.env
keystore-base64.txt
signing-key-info.txt
```

## Platform

- Web/PWA: Netlify
- Android: TWA / Google Play
- Ürün ailesi: ELIFA Platform
