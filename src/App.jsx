import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/Moviedetails";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

 useEffect(() => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzOGE1OGZkYjQ2NzY3ODYxYjIwZWZlYjFlNzUwOGNlZSIsIm5iZiI6MTc3MDI4NzI5NS4xODMsInN1YiI6IjY5ODQ3MGJmYTM4N2U0ZTBhNzZlNzYzOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JMIp_eFWqkg_Dbr_72nwNuYjo8A0DXU8qhTFklVLQ0E"
      }
    };

    fetch("https://api.themoviedb.org/3/movie/popular", options)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(err => console.error(err));
  }, []);

  const filteredMovies = movies?.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <>
      <Navbar />
      <div className="p-6">
        <SearchBar search={search} setSearch={setSearch} />
        <MovieList movies={filteredMovies} onSelect={setSelectedMovie} />
      </div>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}

export default App;