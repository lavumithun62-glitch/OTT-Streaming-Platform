import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function WatchHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);

      const response = await API.get("/user/history");

      setHistory(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load watch history.");
    } finally {
      setLoading(false);
    }
  };

  const continueWatching = (movieId) => {
    navigate(`/stream/${movieId}`);
  };

  const clearHistory = async (movieId) => {
    try {
      await API.delete(`/user/history/${movieId}`);

      setHistory((prev) =>
        prev.filter((movie) => movie.id !== movieId)
      );
    } catch (err) {
      console.error(err);
      alert("Unable to remove history.");
    }
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white px-8 py-8">

      <h1 className="text-5xl font-bold mb-8">
        Watch History
      </h1>

      {history.length === 0 ? (
        <div className="text-center text-gray-400 text-xl">
          No watch history available.
        </div>
      ) : (
        <div className="space-y-6">

          {history.map((movie) => (

            <div
              key={movie.id}
              className="bg-gray-900 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-center"
            >

              <img
                src={
                  movie.poster ||
                  movie.poster_url ||
                  movie.thumbnail ||
                  "https://via.placeholder.com/160x240?text=No+Image"
                }
                alt={movie.title}
                className="w-36 rounded-lg"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold">
                  {movie.title}
                </h2>

                <p className="text-gray-400 mt-2">
                  Last Watched:
                  {" "}
                  {movie.last_watched || "Unknown"}
                </p>

                {movie.progress !== undefined && (
                  <>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-4">
                      <div
                        className="bg-red-600 h-2 rounded-full"
                        style={{
                          width: `${movie.progress}%`,
                        }}
                      />
                    </div>

                    <p className="text-sm text-gray-400 mt-2">
                      {movie.progress}% completed
                    </p>
                  </>
                )}

              </div>

              <div className="flex flex-col gap-3">

                <button
                  onClick={() => continueWatching(movie.id)}
                  className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
                >
                  ▶ Continue
                </button>

                <button
                  onClick={() => clearHistory(movie.id)}
                  className="bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default WatchHistory;