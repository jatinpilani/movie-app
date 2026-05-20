import React from "react";

function HeroSection(props) {
  const movie = props?.senddata?.[9];
  const imgurl = "https://image.tmdb.org/t/p/w500";

  if (!movie) return null;

  return (
    <div className="w-full bg-black text-white">

      {/* BACKGROUND SECTION */}
      <div
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url(${imgurl + movie.backdrop_path})`,
        }}
      >

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

        {/* CONTENT WRAPPER */}
        <div className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:py-16">

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">

            {/* POSTER */}
            <div className="w-full md:w-[30%] flex justify-center md:justify-end">
              <img
                className="rounded-2xl w-40 sm:w-52 md:w-60 lg:w-64 border border-gray-600"
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.original_title}
              />
            </div>

            {/* CONTENT */}
            <div className="w-full md:w-[70%] text-center md:text-left">

              {/* META */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3 py-3 text-sm sm:text-base">

                <span className="bg-pink-600 px-3 py-1 rounded-full text-xs sm:text-sm">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </span>

                <span className="text-gray-300">
                  {movie.release_date}
                </span>

                <span className="text-gray-300">
                  Popular Movie
                </span>

              </div>

              {/* TITLE */}
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold pb-4">
                {movie.original_title}
              </h1>

              {/* OVERVIEW */}
              <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto md:mx-0">
                {movie.overview}
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 py-6 justify-center md:justify-start">

                <button className="bg-pink-500 px-6 py-2 rounded-full hover:bg-pink-600 transition">
                  Play Trailer
                </button>

                <button className="border px-6 py-2 rounded-full hover:border-pink-600 hover:text-pink-600 transition">
                  Add to Watchlist
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default HeroSection;