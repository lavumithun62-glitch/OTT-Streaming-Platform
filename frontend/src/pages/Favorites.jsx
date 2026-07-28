import { useEffect, useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);

      const response = await API.get("/user/favorites");

      setFavorites(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load favorites.");
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (movieId) => {
    try {
      await API.delete(`/user/favorites/${movieId}`);

      setFavorites((prev) =>
        prev.filter((movie) => movie.id !== movieId)
      );
    } catch (err) {
      console.error(err);
      alert("Unable to remove favorite.");
    }
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white p-8">

      <h1 className="text-5xl font-bold mb-10">
        ❤️ My Favorites
      </h1>

      {favorites.length === 0 ? (
        <div className="text-center text-gray-400 text-xl">
          No favorite movies found.
        </div>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={{
                id: movie.id,
                title: movie.title,
                poster:
                  movie.poster ||
                  movie.poster_url ||
                  movie.thumbnail,
                rating: movie.rating,
                favorite: true,
              }}
              onFavorite={(id, isFavorite) => {
                if (!isFavorite) {
                  removeFavorite(id);
                }
              }}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;