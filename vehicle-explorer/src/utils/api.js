const BASE = 'https://vpic.nhtsa.dot.gov/api/vehicles';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

function cacheGet(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) { localStorage.removeItem(key); return null; }
    return data;
  } catch { return null; }
}

function cacheSet(key, data) {
  try { localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() })); } catch {}
}

async function fetchJSON(url, cacheKey) {
  if (cacheKey) {
    const cached = cacheGet(cacheKey);
    if (cached) return cached;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const results = json.Results || [];
  if (cacheKey) cacheSet(cacheKey, results);
  return results;
}

export async function getMakes() {
  return fetchJSON(`${BASE}/GetAllMakes?format=json`, 'nhtsa_makes');
}

export async function getModelsForMake(make) {
  return fetchJSON(
    `${BASE}/GetModelsForMake/${encodeURIComponent(make)}?format=json`,
    `nhtsa_models_${make}`
  );
}

export async function getModelsForMakeYear(make, year) {
  return fetchJSON(
    `${BASE}/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`,
    `nhtsa_models_${make}_${year}`
  );
}

export async function getVehicleTypes() {
  return fetchJSON(`${BASE}/GetVehicleTypesForMake/toyota?format=json`, 'nhtsa_types_toyota');
}

export async function getMakeDetails(makeId) {
  return fetchJSON(
    `${BASE}/GetModelsForMakeId/${makeId}?format=json`,
    `nhtsa_makeid_${makeId}`
  );
}

// Popular makes list for quick access
export const POPULAR_MAKES = [
  'Toyota', 'Ford', 'Chevrolet', 'Honda', 'BMW',
  'Mercedes-Benz', 'Audi', 'Volkswagen', 'Hyundai',
  'Nissan', 'Jeep', 'Dodge', 'Tesla', 'Porsche',
  'Ferrari', 'Lamborghini', 'Mazda', 'Subaru', 'Kia', 'Lexus'
];

export const YEARS = Array.from({ length: 35 }, (_, i) => 2024 - i);
