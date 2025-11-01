const BASE_URL = "http://127.0.0.1:8000";



export async function fetchDistricts() {
  const res = await fetch(`${BASE_URL}/districts/`);
  if (!res.ok) throw new Error(`Districts fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchDistrictPerformance(district) {
  const res = await fetch(`${BASE_URL}/districts/${encodeURIComponent(district)}/`);
  if (!res.ok) throw new Error(`District data fetch failed: ${res.status}`);
  return res.json();
}
