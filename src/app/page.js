import Navbar from '../../components/nav';
import Home from '../../components/home';
import fetchMovieData from '../../services/fetchMovieData';
// import useMovieData from '../../apiHooks';



export default async function Page() {
  const movieData = await fetchMovieData();

  return (
    <div>
      <Navbar />
      <Home data={movieData} />
    </div>
  );
}