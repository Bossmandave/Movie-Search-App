import React, { useContext } from 'react';
import MovieContext from '../context/MovieContext';
import { Link, useLoaderData } from 'react-router';
import { BASE_URL } from '../config/apiBaseUrl';

const MovieDetails = () => {
    const{ addFavorite} = useContext(MovieContext)  
    const movie = useLoaderData()
    
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Back Button */}
      <Link to={"/"} className="container mx-auto px-4 py-6">
        <button className="flex items-center cursor-pointer text-gray-300 hover:text-white mb-6 ml-10 transition">
          <span className="mr-2">←</span>
          Back to Search
        </button>
      </Link>

      {/* Movie Hero Section */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Poster */}
          <div className="lg:w-1/3 flex justify-center">
            <div className="w-full max-w-sm">
              <img 
                src={movie.Poster} 
                alt={movie.Title}
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-2/3">
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {movie.Title}
              </h1>
              <div className="text-2xl text-gray-400 mb-4">
                ({movie.Year})
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center bg-yellow-600 px-3 py-1 rounded-full">
                  <span className="font-bold">⭐ {movie.imdbRating}/10</span>
                </div>
                <span className="text-gray-300">{movie.Runtime}</span>
                <span className="text-gray-300">{movie.Genre}</span>
                <span className="text-gray-300 capitalize">{movie.Type}</span>
              </div>

              <p className="text-lg text-gray-200 leading-relaxed mb-6">
                {movie.Plot}
              </p>

              {/* Movie Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Director</h3>
                  <p className="text-white">{movie.Director}</p>
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Cast</h3>
                  <p className="text-white">{movie.Actors}</p>
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">IMDB ID</h3>
                  <p className="text-white font-mono">{movie.imdbID}</p>
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Type</h3>
                  <p className="text-white capitalize">{movie.Type}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={()=>addFavorite(movie.imdbID)} className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition">
                Add to Favorites
              </button>
              <button className="border border-gray-600 hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold transition">
                Watch Trailer
              </button>
              <button className="border border-gray-600 hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold transition">
                View on IMDB
              </button>
            </div>
          </div>
        </div>
      </div>      
    </div>
  );
};

export default MovieDetails;

export const movieLoader = async({params})=>{
    const{movieId} = params
    try {
    const response = await fetch(`${BASE_URL}&i=${movieId}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch movie details');
    }
    
    const movieData = await response.json();
    
    if (movieData.Response === 'False') {
      throw new Error(movieData.Error || 'Movie not found');
    }
    
    return movieData;
  } catch (error) {
    throw new Error(error.message || 'Failed to load movie');
  }
}