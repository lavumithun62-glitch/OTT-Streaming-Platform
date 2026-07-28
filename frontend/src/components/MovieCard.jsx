import { useNavigate } from "react-router-dom";
import { useState } from "react";

function MovieCard({ movie, onFavorite }) {
  const navigate = useNavigate();

  const [favorite, setFavorite] = useState(
    movie.favorite || false
  );

  const toggleFavorite = () => {
    const value = !favorite;

    setFavorite(value);

    if (onFavorite) {
      onFavorite(movie.id, value);
    }
  };

  const watchMovie = () => {
    navigate(`/stream/${movie.id}`);
  };

  return (
    <div
      className="
      group
      relative
      w-64
      rounded-xl
      overflow-hidden
      bg-zinc-900
      shadow-xl
      cursor-pointer
      transition-all
      duration-300
      hover:scale-110
      hover:z-20
    "
    >
      <img
        src={movie.thumbnail_url || movie.poster}
        alt={movie.title}
        className="w-full h-96 object-cover"
      />

      {/* Rating */}

      <div className="absolute top-3 left-3 bg-black/70 px-2 py-1 rounded text-yellow-400 text-sm font-bold">
        ⭐ {movie.rating || "4.8"}
      </div>

      {/* Favorite */}

      <button
        onClick={toggleFavorite}
        className="absolute top-3 right-3 bg-black/70 rounded-full w-10 h-10 text-xl hover:bg-red-600 transition"
      >
        {favorite ? "❤️" : "🤍"}
      </button>

      {/* Overlay */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-t
        from-black
        via-black/40
        to-transparent
        opacity-0
        group-hover:opacity-100
        transition
        duration-300
        flex
        flex-col
        justify-end
        p-4
      "
      >
        <h2 className="text-2xl font-bold mb-2">
          {movie.title}
        </h2>

        <p className="text-red-400 text-sm mb-2">
          {movie.genre}
        </p>

        <p className="text-gray-300 text-sm line-clamp-3 mb-4">
          {movie.description}
        </p>

        <button
          onClick={watchMovie}
          className="
            bg-red-600
            hover:bg-red-700
            py-3
            rounded-lg
            font-bold
            transition
          "
        >
          ▶ Watch Now
        </button>
      </div>
    </div>
  );
}

export default MovieCard;