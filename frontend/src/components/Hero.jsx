import { useNavigate } from "react-router-dom";

function Hero({ movie }) {
  const navigate = useNavigate();

  if (!movie) return null;

  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${movie.thumbnail_url})`,
      }}
    >
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#141414] to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-8 md:px-16 text-white">
        <span className="inline-block bg-red-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
          Featured
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          {movie.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm md:text-base">
          <span className="bg-yellow-500 text-black px-2 py-1 rounded font-bold">
            ⭐ {movie.rating || "4.8"}
          </span>

          <span className="text-red-400 font-semibold">
            {movie.genre}
          </span>

          <span className="text-gray-300">
            HD
          </span>
        </div>

        <p className="text-lg text-gray-300 leading-8 max-w-2xl mb-8">
          {movie.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate(`/stream/${movie.id}`)}
            className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-bold transition duration-300"
          >
            ▶ Watch Now
          </button>

          <button
            onClick={() => navigate("/movies")}
            className="bg-white/20 backdrop-blur-md hover:bg-white/30 px-8 py-4 rounded-lg font-bold transition duration-300"
          >
            ℹ More Movies
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;