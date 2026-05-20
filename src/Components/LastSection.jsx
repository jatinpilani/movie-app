import React from "react";
import { Link } from "react-router-dom";

function LastSection(props) {
  const imgurl = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="w-full bg-black text-white px-4 sm:px-6 md:px-4 lg:px-10 xl:px-10 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6">
          📈 Popular Movies
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">

          {props.senddata?.map((movie) => (
            <div
              key={movie.id}
              className="bg-[#111827] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 flex flex-col"
            >

              {/* Image */}
              <Link to={`/movie/${movie.id}`}>
                <img
                  className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[320px] object-cover"
                  src={imgurl + movie.poster_path}
                  alt={movie.original_title}
                />
              </Link>

              {/* Content */}
              <div className="p-3 sm:p-4 flex flex-col flex-grow">

                <h2 className="font-semibold text-sm sm:text-base md:text-lg line-clamp-2 min-h-[40px] sm:min-h-[56px]">
                  {movie.original_title}
                </h2>

                <p className="text-gray-400 text-xs sm:text-sm mt-1">
                  {movie.release_date}
                </p>

                {/* Button */}
                <div className="mt-auto pt-4">
                  <button className="w-full border border-gray-500 rounded-md py-2 text-xs sm:text-sm hover:bg-white hover:text-black transition">
                    + Watchlist
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default LastSection;