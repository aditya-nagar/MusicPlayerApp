const BASE_URL = "https://saavn.sumit.co/api";

export const searchSongs = async (query: string) => {
  try {
    const res = await fetch(`${BASE_URL}/search/songs?query=${query}`);
    const json = await res.json();
    return json.data.results;
  } catch (err) {
    console.log("API Error", err);
    return [];
  }
};