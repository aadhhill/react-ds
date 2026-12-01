import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { DEFAULT_POSTER, FALLBACK_MOVIES, getMovies } from "../data/fallbackMovies";
import "./trending.css";

const GENRES = ["All", "Action", "Thriller", "Drama", "Horror", "Comedy"];

function Trending() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(FALLBACK_MOVIES);
  const [genre, setGenre] = useState("All");

  useEffect(() => {
    let active = true;
    getMovies().then((list) => {
      if (active) setMovies(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const sortedMovies = [...movies].sort(
    (a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0)
  );

  const filtered = sortedMovies.filter(
    (m) => genre === "All" || (m.genre || "").toLowerCase().includes(genre.toLowerCase())
  );

  const featured = filtered[0] || sortedMovies[0];

  return (
    <div className="trending-page">
      <Sidebar />

      <main className="trending-main">
        {featured && (
          <section
            className="trending-hero"
            style={{
              backgroundImage: `linear-gradient(to top, var(--bg) 0%, rgba(11,11,15,0.35) 55%, rgba(11,11,15,0.6) 100%), linear-gradient(to right, rgba(11,11,15,0.92) 22%, rgba(11,11,15,0.2) 80%), url("${featured.cover || featured.poster}")`,
            }}
          >
            <div className="trending-tags">
              <span className="trending-badge">#1 Trending on Netflix</span>
              {featured.rating && <span className="trending-rate">★ {featured.rating}/10</span>}
            </div>
            <h1>{featured.name}</h1>
            <p>{featured.desc}</p>
            <div className="trending-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/movies", { state: { movie: featured, play: true } })}
              >
                ▶ Play Now
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/movies", { state: { movie: featured } })}
              >
                Details
              </button>
            </div>
          </section>
        )}

        <section className="trending-controls">
          <div className="trending-head">
            <div>
              <h2>Trending Now</h2>
              <p className="trending-sub">{filtered.length} popular titles</p>
            </div>
          </div>

          <div className="trending-genres">
            {GENRES.map((item) => (
              <button
                key={item}
                type="button"
                className={genre === item ? "genre-btn active" : "genre-btn"}
                onClick={() => setGenre(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="trending-grid">
          {filtered.map((movie, index) => (
            <article
              key={movie._id || `${movie.name}-${index}`}
              className="trending-card"
              onClick={() => navigate("/movies", { state: { movie } })}
            >
              <div className="trending-poster">
                <span className="trending-rank">#{index + 1}</span>
                {movie.rating && <span className="trending-card-rate">★ {movie.rating}</span>}
                <img
                  src={movie.poster || movie.cover || DEFAULT_POSTER}
                  alt={movie.name}
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_POSTER;
                  }}
                />
              </div>
              <div className="trending-info">
                <h3>{movie.name}</h3>
                <p className="trending-genre">{movie.genre || "Featured"}</p>
                <p className="trending-desc">{movie.desc}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Trending;
