import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import MovieRow from "../components/MovieRow";

function Stream() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMovie();
  }, [id]);

  async function loadMovie() {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/content/content/");
      const movieList = response.data;

      setMovies(movieList);

      const selectedMovie = movieList.find(
        (m) => m.id === Number(id)
      );

      if (!selectedMovie) {
        setError("Movie not found.");
        return;
      }

      setMovie(selectedMovie);
    } catch (err) {
      console.error(err);
      setError("Unable to load movie.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white">

      <div className="max-w-7xl mx-auto px-6 py-8">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
        >
          ← Back
        </button>

        <video
          controls
          autoPlay
          poster={movie.thumbnail_url}
          className="w-full rounded-xl shadow-2xl mb-8"
        >
          <source
            src={movie.video_url}
            type="video/mp4"
          />
          Your browser does not support HTML5 video.
        </video>

        <h1 className="text-5xl font-bold mb-4">
          {movie.title}
        </h1>

        <div className="flex flex-wrap gap-4 mb-6">

          <span className="bg-yellow-500 text-black px-3 py-1 rounded font-bold">
            ⭐ {movie.rating || "4.8"}
          </span>

          <span className="text-red-500 font-semibold">
            {movie.genre}
          </span>

          <span className="bg-zinc-800 px-3 py-1 rounded">
            HD
          </span>

        </div>

        <p className="text-gray-300 text-lg leading-8 mb-10">
          {movie.description}
        </p>

        <MovieRow
          title="Related Movies"
          movies={movies.filter(
            (m) =>
              m.genre === movie.genre &&
              m.id !== movie.id
          )}
        />

      </div>

    </div>
  );
}

export default Stream;