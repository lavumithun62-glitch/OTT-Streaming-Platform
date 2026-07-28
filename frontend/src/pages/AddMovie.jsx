import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddMovie() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
    content_type: "movie",
    thumbnail_url: "",
    video_url: ""
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/content/", form);

      alert("Movie added successfully!");

      navigate("/admin");

    } catch (err) {
      console.error(err);
      alert("Failed to add movie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Add New Movie
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            name="title"
            placeholder="Movie Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
            required
          />

          <input
            name="genre"
            placeholder="Genre"
            value={form.genre}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            rows="5"
            value={form.description}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
            required
          />

          <input
            name="thumbnail_url"
            placeholder="Thumbnail URL"
            value={form.thumbnail_url}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
            required
          />

          <input
            name="video_url"
            placeholder="Video URL"
            value={form.video_url}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-bold"
          >
            {loading ? "Adding..." : "Add Movie"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddMovie;