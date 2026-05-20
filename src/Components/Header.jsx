import axios from "axios";
import React, { useEffect, useState, useRef } from "react";

function Header(props) {
  const [searchUrl, setSearchUrl] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const timerRef = useRef(null);

  // 🔹 Debounced search input
  const searchData = (e) => {
    const value = e.target.value;

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      if (value.trim() === "") {
        setResults([]);
        return;
      }

      setSearchUrl(props.sendSearchapi + value);
    }, 500);
  };

  // 🔹 Fetch search results
  const fetchSearch = async () => {
    if (!searchUrl) return;

    try {
      const res = await axios.get(searchUrl);
      setResults(res.data.results);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchSearch();
  }, [searchUrl]);

  return (
    <div className="w-full bg-[#030711] text-white sticky top-0 z-50">

      {/* NAVBAR */}
      <div className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-10 py-3 gap-3">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-xl">🍿</div>
          <div className="text-lg sm:text-xl font-bold cursor-pointer">
            CineVault
          </div>
        </div>

        {/* Menu */}
        <div className="hidden sm:flex gap-4 text-sm md:text-base">
          <span className="cursor-pointer hover:text-pink-500">Home</span>
          <span className="cursor-pointer hover:text-pink-500">Movies</span>
          <span className="cursor-pointer hover:text-pink-500">TV Shows</span>
        </div>

        {/* Search + Button */}
        <div className="flex items-center gap-3 w-full md:w-auto relative">

          <input
            className="w-full md:w-64 border border-gray-600 bg-transparent py-1 px-3 rounded-2xl outline-none"
            onChange={searchData}
            onFocus={() => setShowResults(true)}
            placeholder="Search Movies..."
          />

          <button className="bg-pink-600 px-3 py-1 rounded-2xl hover:bg-pink-700 transition">
            Sign In
          </button>

          {/* SEARCH DROPDOWN */}
          {results.length > 0 && showResults && (
            <div className="absolute top-12 left-0 w-full md:w-80 bg-[#111827] rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">

              {results.slice(0, 8).map((movie) => (
                <div
                  key={movie.id}
                  className="flex gap-3 p-2 hover:bg-gray-800 cursor-pointer"
                  onClick={() => setShowResults(false)}
                >
                  <img
                    className="w-10 h-14 object-cover rounded"
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                        : "https://via.placeholder.com/50"
                    }
                    alt={movie.title}
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      {movie.title}
                    </p>
                    <p className="text-xs text-gray-400">
                      {movie.release_date}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Header;