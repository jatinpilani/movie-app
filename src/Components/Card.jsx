import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";

function Card(props) {
  const imgurl = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="w-full">

      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        navigation
        breakpoints={{
          0: {
            slidesPerView: 2,
          },

          480: {
            slidesPerView: 2,
          },

          640: {
            slidesPerView: 3,
          },

          768: {
            slidesPerView: 4,
          },

          1024: {
            slidesPerView: 4,
          },

          1280: {
            slidesPerView: 5,
          },
          1700:{
            slidesPerView: 6,
          },
          2560:{
            slidesPerView: 6,
          }
        }}
      >
        {props.sendAnotherData?.map((movie) => (
 
          
          <SwiperSlide key={movie.id}>

            <div className="bg-[#111827] rounded-2xl overflow-hidden text-white shadow-lg hover:scale-105 transition duration-300 cursor-pointer flex flex-col h-full">
 <Link to={`/movie/${movie.id}`}>
              {/* Poster */}
              <img
                className="w-full h-[220px] sm:h-[280px] md:h-[320px] lg:h-[350px] object-cover"
                src={imgurl + movie.poster_path}
                alt={movie.original_title}
              />
</Link>
              {/* Content */}
              <div className="p-3 sm:p-4 flex flex-col flex-grow">

                <h2 className="font-semibold text-sm sm:text-base md:text-lg line-clamp-2 min-h-[48px]">
                  {movie.original_title}
                </h2>

                <p className="text-gray-400 text-xs sm:text-sm mt-1">
                  {movie.release_date}
                </p>

                {/* Button */}
                <div className="mt-auto pt-4">
                  <button className="w-full border border-gray-500 rounded-md py-2 text-sm hover:bg-white hover:text-black transition">
                    + Watchlist
                  </button>
                </div>

              </div>
            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}

export default Card;