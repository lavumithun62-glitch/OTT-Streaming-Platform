import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    genre: "",
    rating: "",
    duration: "",
    poster_url: "",
    stream_url: "",
  });

  useEffect(() => {
    loadMovie();
  }, []);

  const loadMovie = async () => {
    try {
      const response = await API.get(`/content/${id}`);

      setMovie({
        title: response.data.title || "",
        description: response.data.description || "",
        genre: response.data.genre || "",
        rating: response.data.rating || "",
        duration: response.data.duration || "",
        poster_url: response.data.poster_url || "",
        stream_url: response.data.stream_url || "",
      });

      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load movie.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value,
    });
  };

  const updateMovie = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await API.put(`/content/${id}`, movie);

      alert("Movie updated successfully.");

      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Unable to update movie.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-[#141414] text-white flex justify-center py-10">

      <div className="bg-gray-900 p-8 rounded-xl w-full max-w-3xl">

        <h1 className="text-4xl font-bold mb-8">
          Edit Movie
        </h1>

        <form
          onSubmit={updateMovie}
          className="space-y-5"
        >

          <input
            name="title"
            value={movie.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-3 rounded bg-gray-800"
          />

          <textarea
            rows="5"
            name="description"
            value={movie.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            name="genre"
            value={movie.genre}
            onChange={handleChange}
            placeholder="Genre"
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            type="number"
            step="0.1"
            name="rating"
            value={movie.rating}
            onChange={handleChange}
            placeholder="Rating"
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            name="duration"
            value={movie.duration}
            onChange={handleChange}
            placeholder="Duration"
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            name="poster_url"
            value={movie.poster_url}
            onChange={handleChange}
            placeholder="Poster URL"
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            name="stream_url"
            value={movie.stream_url}
            onChange={handleChange}
            placeholder="Video URL"
            className="w-full p-3 rounded bg-gray-800"
          />

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-bold"
          >
            {saving ? "Updating..." : "Update Movie"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditMovie;