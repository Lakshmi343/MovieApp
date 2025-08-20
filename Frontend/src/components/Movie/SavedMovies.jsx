import { useState, useEffect } from 'react';
import { moviesAPI } from '../services/api';
import MovieCard from './MovieCard';

const SavedMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSavedMovies();
  }, []);

  const fetchSavedMovies = async () => {
    try {
      const response = await moviesAPI.list();
      setMovies(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch saved movies');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (imdbID) => {
    try {
      await moviesAPI.delete(imdbID);
      // Remove the movie from the local state
      setMovies(movies.filter(movie => movie.imdbID !== imdbID));
      alert('Movie deleted successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete movie');
    }
  };

  if (loading) return <div className="loading">Loading your saved movies...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="saved-movies-container">
      <h2>Your Saved Movies</h2>
      
      {movies.length === 0 ? (
        <p className="no-movies">You haven't saved any movies yet.</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onDelete={handleDelete}
              isSaved={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedMovies;