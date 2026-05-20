import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";

function Movie() {
  const { id } = useParams();
  const imgurl = "https://image.tmdb.org/t/p/w500";

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState([]);
  const [data, setData] = useState([]);

  const API_KEY = "c5db62c69df4918fededa9da9c444e54";

  const ApiSimilarData = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

  // 🔹 Get Movie Details + Cast + Trailer
  let getData = async () => {
    let res = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=credits,videos`
    );

    setMovie(res.data);
    setCast(res.data.credits.cast);

    const ytTrailers = res.data.videos.results.filter(
      (v) => v.site === "YouTube" && v.type === "Trailer"
    );

    setTrailer(ytTrailers);
  };

  // 🔹 Similar Movies
  let GetSimilar = async () => {
    try {
      const res = await axios.get(ApiSimilarData);
      setData(res.data.results);
    } catch (error) {
      console.log("Error fetching similar:", error);
    }
  };

  useEffect(() => {
    getData();
    GetSimilar();
  }, [id]);

  if (!movie) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white">

      {/* ================= HERO SECTION ================= */}
      <div
        className="relative flex flex-col md:flex-row p-4 sm:p-6 md:p-10 lg:p-20 gap-6 items-center w-full bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `url(${imgurl + movie.backdrop_path})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center w-full">

          {/* Poster */}
          <img
            className="w-40 sm:w-52 md:w-64 lg:w-70 rounded-md"
            src={imgurl + movie.poster_path}
            alt={movie.title}
          />

          {/* Details */}
          <div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl mb-4 md:mb-6">
              {movie.title}
            </h1>

            {/* Info */}
            <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-4 md:mb-6 text-sm md:text-base">
              <span className="bg-pink-700 rounded-full px-3 py-1">
                ⭐ {movie.vote_average?.toFixed(1)} ({movie.vote_count})
              </span>

              <span>• {movie.release_date}</span>

              <span>
                • {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="bg-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="max-w-xl text-gray-300 mb-6 text-sm md:text-base">
              {movie.overview}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-pink-800 px-6 py-3 rounded-full">
                Play Trailer
              </button>

              <button className="border px-6 py-3 rounded-full">
                Add To Watchlist
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ================= CAST SECTION ================= */}
      <div className="p-4 sm:p-6 md:p-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6">
          Top Cast
        </h2>

        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4">
          {cast.slice(0, 6).map((actor) => (
            <div
              key={actor.id}
              className="min-w-[140px] sm:min-w-[160px] md:min-w-[180px] bg-gray-900 rounded-xl overflow-hidden"
            >
              <img
                src={
                  actor.profile_path
                    ? `${imgurl}${actor.profile_path}`
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={actor.name}
                className="w-full h-40 sm:h-48 md:h-52 object-cover"
              />

              <div className="p-3">
                <h3 className="font-semibold text-sm md:text-base">
                  {actor.name}
                </h3>

                <p className="text-xs md:text-sm text-gray-400">
                  {actor.character}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= TRAILER SECTION ================= */}
      <div className="p-4 sm:p-6 md:p-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6">
          🎬 Trailers
        </h2>

        {trailer.length === 0 ? (
          <p className="text-gray-400">No trailers available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {trailer.slice(0, 2).map((vid) => (
              <div
                key={vid.id}
                className="rounded-xl overflow-hidden border border-gray-800"
              >
                <iframe
                  className="w-full aspect-video"
                  src={`https://www.youtube.com/embed/${vid.key}`}
                  title={vid.name}
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= SIMILAR SECTION ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 pb-10">

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg sm:text-xl md:text-3xl font-bold">
            Similar Movies
          </h1>

          <button className="text-pink-600 hover:text-pink-400 transition">
            See all →
          </button>
        </div>

        <Card sendAnotherData={data} />
      </div>

    </div>
  );
}

export default Movie;