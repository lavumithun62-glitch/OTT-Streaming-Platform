import { useRef } from "react";
import MovieCard from "./MovieCard";

function MovieRow({ title, movies = [], onFavorite }) {
  const rowRef = useRef(null);

  const scrollLeft = () => {
    rowRef.current?.scrollBy({
      left: -500,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    rowRef.current?.scrollBy({
      left: 500,
      behavior: "smooth",
    });
  };

  if (movies.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">
          {title}
        </h2>

        <p className="text-gray-400">
          No movies available.
        </p>
      </section>
    );
  }

  return (
    <section className="relative mb-14">

      <div className="flex justify-between items-center mb-5 px-2">

        <h2 className="text-3xl font-bold text-white">
          {title}
        </h2>

        <div className="flex gap-2">

          <button
            onClick={scrollLeft}
            className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-red-600 transition"
          >
            ◀
          </button>

          <button
            onClick={scrollRight}
            className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-red-600 transition"
          >
            ▶
          </button>

        </div>

      </div>

      <div
        ref={rowRef}
        className="
          flex
          gap-6
          overflow-x-auto
          scroll-smooth
          pb-4
          px-2
          scrollbar-hide
        "
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="flex-shrink-0"
          >
            <MovieCard
              movie={movie}
              onFavorite={onFavorite}
            />
          </div>
        ))}
      </div>

    </section>
  );
}

export default MovieRow;