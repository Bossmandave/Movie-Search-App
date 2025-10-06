import React, { useContext } from "react";
import MovieContext from "../context/MovieContext";
import { Link } from "react-router";

const MovieList = () => {
  const { searchedMovies, addFavorite } = useContext(MovieContext);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {searchedMovies.map((movie, id) => (
        <div key={id} className="bg-white rounded-lg shadow overflow-hidden">
          <Link to={`movies/${movie.imdbID}`}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-64 object-cover"
            />
          </Link>

          <div className="p-4">
            <h3 className="font-bold text-lg mb-1">{movie.Title}</h3>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{movie.Year}</span>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                {movie.imdbRating}/10
              </span>
            </div>
            <button
              onClick={() => addFavorite(movie.imdbID)}
              className="mt-3 w-full bg-blue-100 text-blue-600 py-1 rounded hover:bg-blue-200 transition"
            >
              Add to Favorites
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
