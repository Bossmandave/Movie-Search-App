import React, { useContext } from "react";
import Header from "../components/Header";
import MovieContext  from "../context/MovieContext";
import MovieList from "../components/MovieList";

const MovieSearchApp = () => {
  const { loading } = useContext(MovieContext);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Movie Results Section */}
        <section className="flex-1">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Search Results
          </h2>
          {loading ? (
            <p className="text-center font-bold mx-auto text-[40px]">Movies are Loading...</p>
          ) : (
            <MovieList/>
          )}
        </section>
      </div>
    </div>
  );
};

export default MovieSearchApp;
