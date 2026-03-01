const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <img
        className="w-full h-72 object-cover"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1">
          {movie.title}
        </h3>
        <p className="text-yellow-500 font-medium">
          ⭐ {movie.vote_average}
        </p>
      </div>
    </div>
  );
};