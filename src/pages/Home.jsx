import { useState } from "react";
import { searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const Home = () => {
  const [movies, setMovies] = useState([]);

  const handleSearch = async (query) => {
    try {
      const data = await searchMovies(query);
      setMovies(data.results);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
  <div className="max-w-6xl mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-center mb-6">
      🎬 Movie Search App
    </h1>

    <SearchBar onSearch={handleSearch} />

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  </div>
</div>
  );
};

export default Home;