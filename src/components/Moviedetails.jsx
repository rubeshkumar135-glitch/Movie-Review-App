

function MovieDetails({ movie, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl w-1/2 mx-auto flex">
            <div>
                <h2 className="text-2xl font-bold">{movie.title}</h2>
                
                <p className="my-2">{movie.overview}</p>
                    
                <p className="font-bold"> Release Date : <span className="font-semibold">{movie.release_date}</span></p>

                <div className="my-3">
                    <p className="font-bold">Rating : 
                    <span className="font-semibold"> {movie.vote_average}</span></p>
                </div>

                <button
                    onClick={onClose}
                    className="mt-4 bg-red-600 text-white px-8 py-2 font-semibold rounded-3xl"
                    >
                    Close
                </button>
            </div>
        </div>
    </div>
  );
}

export default MovieDetails;