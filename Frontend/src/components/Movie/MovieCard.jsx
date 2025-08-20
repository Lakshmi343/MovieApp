const MovieCard = ({ movie, onSave, onDelete, isSaved = false }) => {
  const handleSave = () => {
    onSave(movie);
  };

  const handleDelete = () => {
    onDelete(movie.imdbID);
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        {movie.poster !== 'N/A' ? (
          <img src={movie.poster} alt={movie.title} />
        ) : (
          <div className="no-poster">No Image Available</div>
        )}
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>Year: {movie.year}</p>
      </div>
      <div className="movie-actions">
        {!isSaved ? (
          <button onClick={handleSave} className="save-btn">
            Save
          </button>
        ) : (
          <button onClick={handleDelete} className="delete-btn">
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;