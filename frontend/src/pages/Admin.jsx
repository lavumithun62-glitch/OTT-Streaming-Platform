import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {
  const [movies, setMovies] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
    content_type: "movie",
    thumbnail_url: "",
    video_url: ""
  });

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    try {
      const res = await API.get("/content/");
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function addMovie() {
    try {
      await API.post("/content/", form);

      setForm({
        title: "",
        description: "",
        genre: "",
        content_type: "movie",
        thumbnail_url: "",
        video_url: ""
      });

      loadMovies();
    } catch (err) {
      console.error(err);
      alert("Failed to add movie");
    }
  }

  async function deleteMovie(id) {
    if (!window.confirm("Delete this movie?")) return;

    await API.delete(`/content/${id}`);
    loadMovies();
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid gap-4 mb-10">

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="p-3 rounded bg-zinc-800"
        />

        <input
          name="genre"
          placeholder="Genre"
          value={form.genre}
          onChange={handleChange}
          className="p-3 rounded bg-zinc-800"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-3 rounded bg-zinc-800"
        />

        <input
          name="thumbnail_url"
          placeholder="Thumbnail URL"
          value={form.thumbnail_url}
          onChange={handleChange}
          className="p-3 rounded bg-zinc-800"
        />

        <input
          name="video_url"
          placeholder="Video URL"
          value={form.video_url}
          onChange={handleChange}
          className="p-3 rounded bg-zinc-800"
        />

        <button
          onClick={addMovie}
          className="bg-red-600 py-3 rounded font-bold hover:bg-red-700"
        >
          Add Movie
        </button>

      </div>

      <table className="w-full border-collapse">

        <thead>
          <tr className="bg-zinc-900">
            <th className="p-3">ID</th>
            <th>Title</th>
            <th>Genre</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {movies.map(movie => (

            <tr
              key={movie.id}
              className="border-b border-zinc-700"
            >
              <td className="p-3">{movie.id}</td>
              <td>{movie.title}</td>
              <td>{movie.genre}</td>

              <td>
                <button
                  onClick={() => deleteMovie(movie.id)}
                  className="bg-red-600 px-3 py-2 rounded"
                >
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Admin;