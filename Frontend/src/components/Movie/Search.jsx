import { useState } from 'react';
import { moviesAPI } from '../services/api';
import MovieCard from './MovieCard';
import { useAuth } from '../context/AuthContext';

const Search = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await moviesAPI.search(query);
      setMovies(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (movie) => {
    try {
      await moviesAPI.save(movie);
      alert('Movie saved successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save movie');
    }
  };

  return (
    <div className="search-container">
      <h2>Search Movies</h2>
      
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter movie title"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSave={handleSave}
            isSaved={false}
          />
        ))}
      </div>

      {movies.length === 0 && !loading && (
        <p className="no-results">No movies found. Try a different search.</p>
      )}
    </div>
  );
};

export default Search;