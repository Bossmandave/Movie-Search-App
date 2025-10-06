import React from "react";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-6xl mb-4">🎬</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          No Movies Found
        </h1>
        <p className="text-gray-600 mb-4">
          We couldn't find any movies matching your search.
        </p>
        <p className="text-gray-500 text-sm mb-6">
          Try different keywords or browse popular movies.
        </p>
        <Link to={"/"}>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Browse All Movies
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Error;
