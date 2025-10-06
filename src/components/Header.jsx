import React, { useContext, useState } from "react";
import MovieContext  from "../context/MovieContext";

const Header = () => {
  const { getMovies, loading } = useContext(MovieContext); //gets context
  const [searchValue, setSearchValue] = useState(""); //state for searchbar

  function searchMovies(){
    if(searchValue == "") return //stops the code so undefined data in search field is not sent to the api
    getMovies(searchValue)
  }
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Movie Search</h1>
      <div className="flex gap-2">
        <input
          type="text"
          value={searchValue}
          required
          onChange={(e) => setSearchValue(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search for movies..."
          // Add your onChange/value later
        />
        <button
          disabled={loading}
          onClick={searchMovies}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>
    </header>
  );
};

export default Header;
