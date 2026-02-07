import { useState } from "react";
import StarRating from "./StarRating";
import {  FaStar} from "react-icons/fa";
import MovieDetails from "./Moviedetails";

function MovieCard({ movie }) {
  const [ratings, setRatings] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  const handleUserRating = (newRating) => {
    setRatings([...ratings, newRating]);
  };


  const averageRating =
    ratings.length > 0
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
      : "Rate The Movie";

  return (
    <div className=" border rounded-2xl  bg-gray-900 shadow">
      <img
       src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full rounded-2xl rounded-b-none"
      />

      <h2 className="m-2 font-semibold text-gray-50 text-lg"><span className="font-bold px-1">Title :</span>{movie.title}</h2>

      <p className="mx-2 text-gray-50"><span className="font-bold px-1">Date :</span> {movie.release_date}</p>

      <StarRating onRate={handleUserRating} />

        <div className="flex items-center mx-2 mb-3">
            <div className="hidden md:r-2 text-amber-300 text-xl">
                <FaStar/>
            </div>
            <div className="text-gray-50 font-bold">
                  Average Rating: <span className="text-red-600 font-semibold">{averageRating}</span>
            </div>
        </div>

        <button onClick={() => setShowDetails(true)} className="w-40 mx-auto flex justify-center bg-red-600 text-gray-50 mt-2 mb-3 py-2 rounded-3xl font-semibold">
         View Details
        </button>

        {showDetails && (<MovieDetails movie={movie} onClose={() => setShowDetails(false)}/>)}
    </div>
  );
}

export default MovieCard;