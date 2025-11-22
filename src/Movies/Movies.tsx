
import { useDispatch, useSelector } from "react-redux";
import type { JSX } from "react";
import type Movie from "../types/Movie";
import MovieEdit from "./MovieEdit"; 
import type { RootState } from "../store";

export default function Movies(): JSX.Element {
 
  const movies = useSelector((state: RootState): Movie[] => state.movies);
  const dispatch = useDispatch();
  const handleDelete = (id: string): void => {
    dispatch({ type: "movies/delete", payload:{id} });
  };

  return (
    <div className= "flex flex-col items-center w-full mt-10 bg-gray-400 p-2 px-2"> 
      <div className="w-full max-w-7xl bg-gray-200 shadow-md rounded-xl">
        <h1 className="sticky top-5 z-10 p-4 bg-gray-100 shadow-md rounded-xl text-center text-red-900 text-sm font-medium">
      Movies
    </h1>
      <ul className="overflow-y-auto max-h-[60vh] bg-gray-200 rounded-xl p-4 mt-4 shadow-md">
      {movies.map((movie: Movie) => (
        <li key={movie.id} className="border-b last:border-b-0 py-4">
          <h3 className='text-base font-semibold'>{movie.title}</h3>
          <p>genre: {movie.genre}</p>
          <p>country: {movie.country}</p>
          <p>release date: {movie.releaseDate}</p>
          <button onClick={() => handleDelete(movie.id)} className="mt-2 px-3 py-1  bg-linear-to-r from-gray-300 via-sky-300 via-50% to-gray-400 to-90%  text-red-900 rounded hover:bg-red-500 transition shadow-sm">
           delete </button>
          <MovieEdit movie={movie} />
        </li>
          ))}
    </ul>
     </div>
       </div>
  );
}
