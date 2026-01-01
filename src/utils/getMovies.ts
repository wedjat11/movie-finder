export async function getMovies(query: string) {
  const url = `http://www.omdbapi.com/?apikey=bda0b8e4&s=${query}`;
  const response = await fetch(url);
  const data = await response.json();

  return data.Search ?? [];
}
