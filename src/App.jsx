import React, { useEffect, useState } from 'react'
import Header from './Components/Header'
import HeroSection from './Components/HeroSection'
import TrendingSection from './Components/TrendingSection'
import LastSection from './Components/LastSection'
import axios from 'axios'

function App() {
   let [data,setdata]=useState([]);
   let [dataweek,setdataweek]=useState([]);

  
  const api =
    "https://api.themoviedb.org/3/movie/popular?api_key=c5db62c69df4918fededa9da9c444e54";

   const weekApi="https://api.themoviedb.org/3/trending/movie/week?api_key=c5db62c69df4918fededa9da9c444e54";

   let serachapi="https://api.themoviedb.org/3/search/movie?api_key=c5db62c69df4918fededa9da9c444e54&query="

  const fetchData = async () => {
    try {
      const res = await axios.get(api);

      setdata(res.data.results);         
      
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };
   const fetchDataWeek = async () => {
    try {
      const res = await axios.get(weekApi);

      setdataweek(res.data.results);         
      
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    fetchDataWeek()
  }, []);
if (!data) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div>
      <Header sendSearchapi={serachapi}/>
      <HeroSection senddata={data}/>
      <TrendingSection senddata={data}/>
      <LastSection senddata={dataweek}/>
    </div>
  )
}

export default App