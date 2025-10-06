import React, { useContext } from "react";
import { NavLink } from "react-router";
import MovieContext from "../context/MovieContext";

const MovieNavigation = () => {
  const { favorite } = useContext(MovieContext);
  return (
    <nav className="bg-gray-900 border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <span className="text-xl font-bold text-white">🎬 MovieHub</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            {/* Home Link */}
            <NavLink
              to=""
              className={({ isActive }) => {
                return `flex items-center px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`;
              }}
            >
              <span className="mr-2">🏠</span>
              Home
            </NavLink>

            {/* Favorites Link with Badge */}
            <NavLink
              to="favorites"
              className={({ isActive }) => {
                return `flex items-center px-4 py-2 rounded-lg transition relative ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`;
              }}
            >
              <span className="mr-2">❤️</span>
              Favorites
              {favorite.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favorite.length}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MovieNavigation;
