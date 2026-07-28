import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);

      const response = await API.get("/content/content/");

      setMovies(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load movies.");
    } finally {
      setLoading(false);
    }
  };

  const genres = useMemo(() => {
    const list = movies
      .map((movie) => movie.genre)
      .filter(Boolean);

    return ["All", ...new Set(list)];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        ?.toLowerCase()
        .includes(searchText.toLowerCase());

      const matchesGenre =
        selectedGenre === "All" ||
        movie.genre === selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }, [movies, searchText, selectedGenre]);

  const handleFavorite = async (movieId, isFavorite) => {
    try {
      if (isFavorite) {
        await API.post("/user/favorites", {
          content_id: movieId,
        });
      } else {
        await API.delete(`/user/favorites/${movieId}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white px-6 py-8">

      <h1 className="text-5xl font-bold mb-2">
        Browse Movies
      </h1>

      <p className="text-gray-400 mb-8">
        {filteredMovies.length} movies available
      </p>

      <div className="flex flex-col lg:flex-row gap-4 mb-8">

        <div className="flex-1">
          <SearchBar onSearch={setSearchText} />
        </div>

        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3"
        >
          {genres.map((genre) => (
            <option key={genre}>
              {genre}
            </option>
          ))}
        </select>

      </div>

      {filteredMovies.length === 0 ? (
        <div className="text-center text-gray-400 text-xl mt-20">
          No movies found.
        </div>
      ) : (
        <div className="grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onFavorite={handleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;