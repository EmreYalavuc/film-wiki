const BASE_URL = "https://rickandmortyapi.com/api";

export async function getCharacters(page = 1, name = "") {
  const res = await fetch(
    `${BASE_URL}/character?page=${page}&name=${name}`
  );
  if (!res.ok) throw new Error("Characters not found");
  return res.json();
}

export async function getCharacter(id) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error("Character not found");
  return res.json();
}

export async function getEpisodes(page = 1) {
  const res = await fetch(`${BASE_URL}/episode?page=${page}`);
  if (!res.ok) throw new Error("Episodes not found");
  return res.json();
}

export async function getEpisode(id) {
  const res = await fetch(`${BASE_URL}/episode/${id}`);
  if (!res.ok) throw new Error("Episode not found");
  return res.json();
}

export async function getLocations(page = 1) {
  const res = await fetch(`${BASE_URL}/location?page=${page}`);
  if (!res.ok) throw new Error("Locations not found");
  return res.json();
}

// ---------- YENİ EKLENDİ ----------
export async function getCharacterByUrl(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Character not found");
  return res.json();
}
