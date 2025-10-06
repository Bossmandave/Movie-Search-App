import MovieSearchApp from "./pages/MovieSearch";
import { MovieContextProvider } from "./context/MovieContext";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import MovieLayout from "./layout/MovieLayout";
import Favourite from "./pages/Favourite";
import MovieDetails, { movieLoader } from "./pages/MovieDetails";
import ErrorPage from "./pages/ErrorPage";
import Error from "./components/Error";

function App() {
  const routeDetails = createRoutesFromElements(
    <Route path="/" element={<MovieLayout />} errorElement={<ErrorPage />}>
      <Route index element={<MovieSearchApp />} />
      <Route path="favorites" element={<Favourite />} />
      <Route path="movies/:movieId" element={<MovieDetails />} loader={movieLoader} errorElement={<Error/>} />
    </Route>
  );
  const router = createBrowserRouter(routeDetails);
  return (
    <MovieContextProvider>
      <RouterProvider router={router} />
    </MovieContextProvider>
  );
}

export default App;
