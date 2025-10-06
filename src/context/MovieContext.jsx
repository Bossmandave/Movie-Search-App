import { useEffect, useState } from "react";
import { createContext } from "react";
import { BASE_URL } from "../config/apiBaseUrl";

const MovieContext = createContext({
  searchedMovies: [{}], // initial values of context just for autocomplete
  getMovies: () => {},
  loading: false,
  favorite: [],
  addFavorite: () => {},
  removeFavorite: () => {},
});

export const MovieContextProvider = ({ children }) => {
  const [searchedMovies, setSearchedMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState([]);

  //initially load favorites
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites"));
    if (favorites == undefined) return;
    setFavorite(favorites);
  }, []);

  //Initially display movies
  useEffect(() => {
    const fetchInitialMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${BASE_URL}&s=Spiderman`);
        const data = await response.json();
        const fetchedMovieData = data.Search;
        setSearchedMovies(fetchedMovieData);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    fetchInitialMovies();
  }, []);

  //Get movies based on search
  const getMovies = async (searchParam) => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}&s=${searchParam}`); //accept a parameter so that it can accept dynamic search
      const data = await response.json();
      const fetchedMovieData = data.Search;

      //to stop it from return undefined and crashing the searchdata that was mapped in MovieSearch
      if (fetchedMovieData == undefined) {
        alert("Fill a reasonable search");
        setLoading(false);
        return;
      }
      setSearchedMovies(fetchedMovieData);
      setLoading(false);
    } catch (error) {
      console.error(error || "you have an error");
    }
  };

  //Add favorite
  function addFavorite(imdbID) {
    const selectedFavorite = searchedMovies.filter(
      (movie) => imdbID === movie.imdbID
    );

    const alreadyExist = favorite.filter((fav) => fav.imdbID == imdbID); // check if the key exist in the favorite array so it wouldnt give an  error of sharing two keys

    if (alreadyExist.length !== 0) {
      //if the lenth of the filtered array of elements having the same key is not 0, meaning it exits, kill the code
      alert("already added to favorite")
      return;
    }

    //set favorite
    setFavorite((prev) => {
      const updatedFavorite = [...prev, ...selectedFavorite];
      localStorage.setItem("favorites", JSON.stringify(updatedFavorite)); // save to localstorage
      return updatedFavorite;
    });
  }

  //remove favorite
  function removeFavorite(identity) {
    setFavorite(() => {
      const removedFavorite = favorite.filter((movie, id) => id !== identity);
      localStorage.setItem("favorites", JSON.stringify(removedFavorite));
      return removedFavorite;
    });
  }

  //context values
  const ctxValues = {
    searchedMovies: searchedMovies,
    getMovies: getMovies,
    loading: loading,
    favorite: favorite,
    addFavorite: addFavorite,
    removeFavorite: removeFavorite,
  };

  return <MovieContext value={ctxValues}>{children}</MovieContext>;
};

export default MovieContext
