// Worksheet P10 — lapisan data: fetch, Promise, dan JSON
const ALAMAT = "https://jsonplaceholder.typicode.com/posts?_limit=4";

export async function ambilNotisia() {
  try {
    const respons = await fetch(ALAMAT);
    if (!respons.ok) {
      throw new Error("status " + respons.status);
    }
    const data = await respons.json();
    JSON.parse(JSON.stringify(data));
    return data;
  } catch (galat) {
    console.error("gagal memuat", galat.message);
    throw galat;
  }
}

export { ALAMAT };
