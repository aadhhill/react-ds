import { useNavigate } from "react-router-dom";
import { DEFAULT_POSTER, FALLBACK_MOVIES } from "../data/fallbackMovies";
import "./moviecard.css";

function MovieCard({ Mtitle = "Movies", movies = FALLBACK_MOVIES, onSelectMovie }) {
  const navigate = useNavigate();

  function handleClick(movie) {
    if (onSelectMovie) {
      onSelectMovie(movie);
    } else {
      navigate("/movies", { state: { movie } });
    }
  }

  return (
    <section className="movie-row">
      <div className="row-heading">
        <span className="row-bar" />
        <h2 className="title">{Mtitle}</h2>
      </div>

      <div className="list">
        {movies.map((movie, index) => (
          <div
            key={movie._id || `${movie.name}-${index}`}
            className="movie-card"
            onClick={() => handleClick(movie)}
          >
            <div className="card-poster">
              {movie.rating && <span className="card-rating">★ {movie.rating}</span>}
              <img
                src={movie.poster || movie.cover || DEFAULT_POSTER}
                alt={movie.name}
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_POSTER;
                }}
              />
            </div>
            <div className="card-meta">
              <h3>{movie.name}</h3>
              {movie.genre && <p>{movie.genre}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MovieCard;
