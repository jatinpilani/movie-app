import React from "react";
import Card from "./Card";

function TrendingSection(props) {
  return (
    <div className="w-full bg-black text-white px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-10">
      
      <div className="max-w-400 mx-auto">

        {/* Heading */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            🔥 Trending Now
          </h1>

          <button className="text-pink-600 hover:text-pink-400 transition">
            See all →
          </button>
        </div>

        {/* Cards */}
        <Card sendAnotherData={props.senddata} />

      </div>
    </div>
  );
}

export default TrendingSection;