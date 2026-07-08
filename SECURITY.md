# Security Policy

Bu repo public yapılabilecek kaynak/deploy dosyalarını içerir. Key, signing dosyası veya Play Store release artifact içermez.

## Yasak dosyalar

- `*.keystore`
- `*.jks`
- `*.p12`
- `*.pem`
- `*.aab`
- `*.apk`
- `keystore-base64.txt`
- `signing-key-info.txt`
- `.env`

## API key standardı

Google Places API key, Netlify Environment Variable olarak `GOOGLE_PLACES_API_KEY` adıyla saklanır. Client-side dosyalarda API key tutulmaz.
