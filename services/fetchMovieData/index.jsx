
export default async function fetchMovieData() {
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'fa6ed73b52mshb47fba24129362cp12b7b1jsn395d499d7677',
      'x-rapidapi-host': 'imdb236.p.rapidapi.com',
      'Content-Type': 'application/json',
  },
  };

  try {
    const response = await fetch(process.env.RAPID_API_URL, options);
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie data:', error);
    return null;
  }
}
