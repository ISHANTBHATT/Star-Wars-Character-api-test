const SWAPI_BASE = "https://swapi.dev/api";

export const fetchCharacters = async (page = 1) => {
  const response = await fetch(`${SWAPI_BASE}/people/?page=${page}`);
  if (!response.ok) throw new Error("Failed to fetch characters");
  return response.json();
};

export const fetchHomeworld = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch homeworld");
  return response.json();
};

export const fetchFilmCount = async (filmUrls) => {
  return filmUrls.length;
};

export const getSpeciesFromUrl = async (speciesUrls) => {
  if (speciesUrls.length === 0) return ["Unknown"];
  try {
    const species = await Promise.all(
      speciesUrls.map(async (url) => {
        const response = await fetch(url);
        if (!response.ok) return "Unknown";
        const data = await response.json();
        return data.name;
      })
    );
    return species;
  } catch {
    return ["Unknown"];
  }
};
