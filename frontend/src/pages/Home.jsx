import { useEffect, useState } from "react";
import API from "../services/api";

import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  async function fetchMovies() {
    try {
      const response = await API.get("/content/content/");
      setMovies(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load movies.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  const featuredMovie = movies[0];

  return (
    <div className="bg-[#141414] min-h-screen text-white">

      {/* Hero Banner */}
      <Hero movie={featuredMovie} />

      {/* Movie Sections */}
      <div className="relative z-10 -mt-24 px-6 md:px-10 space-y-14 pb-16">

        <MovieRow
          title="🔥 Trending Now"
          movies={movies}
        />

        <MovieRow
          title="🎬 Action Movies"
          movies={movies.filter(
            (movie) =>
              movie.genre?.toLowerCase().includes("action")
          )}
        />

        <MovieRow
          title="🎵 Music"
          movies={movies.filter(
            (movie) =>
              movie.genre?.toLowerCase().includes("music")
          )}
        />

        <MovieRow
          title="⭐ Recommended"
          movies={movies}
        />

      </div>

    </div>
  );
}

export default Home;