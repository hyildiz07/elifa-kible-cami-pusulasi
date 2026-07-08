// ELIFA Kıble & Cami Pusulası — Google Places proxy
// Public repo güvenliği: GOOGLE_PLACES_API_KEY sadece Netlify Environment Variable olarak saklanır.

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });

const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Sadece POST desteklenir.' }, 405);

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return json({ error: 'GOOGLE_PLACES_API_KEY Netlify ortam değişkeni eksik.' }, 500);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Geçersiz JSON isteği.' }, 400);
  }

  const lat = toNumber(body.lat);
  const lng = toNumber(body.lng);
  const radius = Math.max(100, Math.min(10000, toNumber(body.radius) || 5000));
  const max = Math.max(1, Math.min(10, Math.floor(toNumber(body.max) || 3)));

  if (lat === null || lng === null || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return json({ error: 'Geçersiz konum bilgisi.' }, 400);
  }

  try {
    const res = await fetch('https://places.googleapis.com/v1/places:searchNearby', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.displayName,places.location,places.id'
      },
      body: JSON.stringify({
        includedTypes: ['mosque'],
        maxResultCount: max,
        rankPreference: 'DISTANCE',
        locationRestriction: {
          circle: {
            center: { latitude: lat, longitude: lng },
            radius
          }
        },
        languageCode: 'tr'
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) return json({ error: data.error?.message || `Google Places HTTP ${res.status}` }, res.status);
    return json(data);
  } catch (error) {
    return json({ error: error?.message || 'Cami araması başarısız.' }, 500);
  }
};

export const config = { path: '/api/nearby-mosques' };
