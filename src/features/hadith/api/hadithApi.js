// Klien untuk API hadits publik (https://github.com/gadingnst/hadith-api)
// yang menyediakan 9 kitab hadits dengan teks Arab dan terjemahan Indonesia.

export const API_BASE =
  import.meta.env?.VITE_HADITH_API_URL || 'https://api.hadith.gading.dev';

async function getJson(path, signal) {
  const res = await fetch(`${API_BASE}${path}`, { signal });
  if (!res.ok) {
    throw new Error(`Gagal memuat data (HTTP ${res.status})`);
  }
  const json = await res.json();
  if (json?.error || !json?.data) {
    throw new Error(json?.message || 'Respons API tidak valid');
  }
  return json.data;
}

function normalisasiHadits(kitab, h) {
  return {
    id: `${kitab.id}-${h.number}`,
    kitabId: kitab.id,
    kitab: kitab.name,
    nomor: h.number,
    arab: h.arab,
    terjemah: h.id,
    sumber: [`${kitab.name} no. ${h.number}`],
  };
}

export async function fetchDaftarKitab(signal) {
  const data = await getJson('/books', signal);
  return data.map((k) => ({ id: k.id, nama: k.name, jumlah: k.available }));
}

export async function fetchHaditsRange(kitabId, dari, sampai, signal) {
  const data = await getJson(`/books/${encodeURIComponent(kitabId)}?range=${dari}-${sampai}`, signal);
  const kitab = { id: data.id, name: data.name };
  return {
    kitab: { id: data.id, nama: data.name, jumlah: data.available },
    hadits: (data.hadiths || []).map((h) => normalisasiHadits(kitab, h)),
  };
}

export async function fetchHaditsNomor(kitabId, nomor, signal) {
  const data = await getJson(`/books/${encodeURIComponent(kitabId)}/${nomor}`, signal);
  return normalisasiHadits({ id: data.id, name: data.name }, data.contents);
}
