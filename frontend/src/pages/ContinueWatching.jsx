import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function ContinueWatching() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadContinueWatching();
  }, []);

  const loadContinueWatching = async () => {
    try {
      setLoading(true);

      const response = await API.get("/user/continue");

      setMovies(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load continue watching.");
    } finally {
      setLoading(false);
    }
  };

  const resumeMovie = (movieId) => {
    navigate(`/stream/${movieId}`);
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white px-8 py-8">

      <h1 className="text-5xl font-bold mb-10">
        Continue Watching
      </h1>

      {movies.length === 0 ? (
        <div className="text-center text-gray-400 text-xl">
          No unfinished movies.
        </div>
      ) : (
        <div className="space-y-6">

          {movies.map((movie) => (

            <div
              key={movie.id}
              className="bg-gray-900 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-center"
            >

              <img
                src={
                  movie.poster ||
                  movie.poster_url ||
                  movie.thumbnail ||
                  "https://via.placeholder.com/160x240?text=No+Poster"
                }
                alt={movie.title}
                className="w-36 rounded-lg"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold">
                  {movie.title}
                </h2>

                <p className="text-gray-400 mt-2">
                  {movie.description || "Resume watching where you left off."}
                </p>

                <div className="w-full bg-gray-700 rounded-full h-3 mt-5">

                  <div
                    className="bg-red-600 h-3 rounded-full"
                    style={{
                      width: `${movie.progress || 0}%`,
                    }}
                  />

                </div>

                <p className="mt-2 text-gray-400">
                  {movie.progress || 0}% Completed
                </p>

              </div>

              <button
                onClick={() => resumeMovie(movie.id)}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold"
              >
                ▶ Resume
              </button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default ContinueWatching;