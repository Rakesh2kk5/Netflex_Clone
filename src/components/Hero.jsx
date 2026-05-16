import React, { useEffect, useState } from "react";
import HeroBG from "../assets/herobg2.jpg";
import { Bookmark, Play } from "lucide-react";

const Hero = () => {
  const [movie, setMovie] = useState(null);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhYzU0M2VlNGJmMGM4ZjM5ZmFiYmRjMDVlYjUwMjgzMyIsIm5iZiI6MTc3ODY1NTQ2OS4yMjEsInN1YiI6IjZhMDQyMGVkNWJiYTE1NmYxMzg4NjIwOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.5UwtBVEd3NAogUP9sjgLTYjzKwczreZLhwJyZH0DnYQ",
    },
  };

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
      options,
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.results && res.results.length > 0) {
          const randomIndex = Math.floor(Math.random() * res.results.length);
          setMovie(res.results[randomIndex]);
        }
      })
      .catch((err) => console.error(err));
  }, []);
  if (!movie) {
    return <div>Loading...</div>;
  }

  return (
    <div className="text-white relative">
      <img
        src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
        alt="bg-img"
        className="w-full rounded-2xl b-[480px] object-center object-cover"
      />

      <div className="flex space-x-2 md:space-x-4 absolute bottom-3 left-4 md:bottom-8 md:left-10">
        <button className="cursor-pointer flex justify-center items-center bg-white hover:bg-grey-200 text-[#e50914] py-2 px-4 rounded-full text-sm md:text-base">
          <Bookmark className="mr-2 w-4 h-5 md:w-5 md:h-5" /> Save for later
        </button>

        <button className="cursor-pointer flex justify-center items-center bg-[#e50914] text-white  py-2 px-4 rounded-full text-sm md:text-base">
          <Play className="mr-2 w-4 h-5 md:w-5 md:h-5" />
          Watch Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
