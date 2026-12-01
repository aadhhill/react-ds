import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import plusIcon from "../assets/add-circle-line.svg";
import thumbIcon from "../assets/thumb-up-line.svg";
import MovieCard from "../components/MovieCard";
import Sidebar from "../components/Sidebar";
import { DEFAULT_POSTER, FALLBACK_MOVIES, getMovies } from "../data/fallbackMovies";
import "./movies.css";

const GENRES = ["All", "Action", "Thriller", "Drama", "Horror", "Comedy"];

function getEmbedUrl(url) {
  if (!url) return "";
  if (url.includes("youtube.com/embed/")) {
    return `${url}${url.includes("?") ? "&" : "?"}autoplay=1`;
  }
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  if (match) {
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
  }
  return "";
}

function Movies() {
  const location = useLocation();
  const [movies, setMovies] = useState(FALLBACK_MOVIES);
  const [genre, setGenre] = useState("All");
  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  const [selectedMovie, setSelectedMovie] = useState(location.state?.movie || null);
  const [playing, setPlaying] = useState(Boolean(location.state?.play));
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  if (location.key !== prevLocationKey) {
    setPrevLocationKey(location.key);
    setSelectedMovie(location.state?.movie || null);
    setPlaying(Boolean(location.state?.play));
    setLiked(false);
    setAdded(false);
  }

  useEffect(() => {
    let active = true;
    getMovies().then((list) => {
      if (active) setMovies(list);
    });
    return () => {
      active = false;
    };
  }, []);

  function handleSelectMovie(nextMovie) {
    setSelectedMovie(nextMovie);
    setPlaying(false);
    setLiked(false);
    setAdded(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filteredMovies = movies.filter(
    (m) => genre === "All" || (m.genre || "").toLowerCase().includes(genre.toLowerCase())
  );

  if (!selectedMovie) {
    return (
      <div className="movies-page">
        <Sidebar />

        <main className="m-section m-browse">
          <div className="m-browse-header">
            <h1>All Movies</h1>
            <p>{filteredMovies.length} movies available — click any movie to view details</p>
          </div>

          <div className="m-genres">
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

          <div className="m-grid">
            {filteredMovies.map((item, index) => (
              <article
                key={item._id || `${item.name}-${index}`}
                className="m-grid-card"
                onClick={() => handleSelectMovie(item)}
              >
                <div className="m-grid-poster">
                  {item.rating && <span className="m-grid-rate">★ {item.rating}</span>}
                  <img
                    src={item.poster || item.cover || DEFAULT_POSTER}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_POSTER;
                    }}
                  />
                </div>
                <div className="m-grid-info">
                  <h3>{item.name}</h3>
                  <p className="m-grid-genre">{item.genre || "Movie"}</p>
                  <p className="m-grid-desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const mediaUrl = selectedMovie.video || selectedMovie.trailer;
  const embedUrl = getEmbedUrl(mediaUrl);

  return (
    <div className="movies-page">
      <Sidebar />

      <main className="m-section">
        <section
          className="m-hero"
          style={{
            backgroundImage: `linear-gradient(to top, var(--bg) 0%, rgba(11,11,15,0.35) 55%, rgba(11,11,15,0.65) 100%), linear-gradient(to right, rgba(11,11,15,0.92) 20%, rgba(11,11,15,0.18) 80%), url("${selectedMovie.backdrop || selectedMovie.cover || selectedMovie.poster}")`,
          }}
        >
          <button
            type="button"
            className="m-back"
            onClick={() => {
              setSelectedMovie(null);
              setPlaying(false);
            }}
          >
            ← All Movies
          </button>

          <div className="m-pills">
            {selectedMovie.rating && <span className="m-gold">★ {selectedMovie.rating}/10</span>}
            {selectedMovie.year && <span>{selectedMovie.year}</span>}
            {selectedMovie.duration && <span>{selectedMovie.duration}</span>}
            <span>HD</span>
          </div>

          {selectedMovie.titleLogo ? (
            <img src={selectedMovie.titleLogo} alt={selectedMovie.name} className="m-logo" />
          ) : (
            <h1>{selectedMovie.name}</h1>
          )}

          <div className="m-hero-button">
            <button type="button" className="btn-primary" onClick={() => setPlaying(!playing)}>
              {playing ? "Close Player" : "▶ Play Movie"}
            </button>
            <button
              type="button"
              className={added ? "action-pill active" : "action-pill"}
              onClick={() => setAdded(!added)}
            >
              <img src={plusIcon} alt="" />
              <span>{added ? "In My List" : "My List"}</span>
            </button>
            <button
              type="button"
              className={liked ? "action-pill active" : "action-pill"}
              onClick={() => setLiked(!liked)}
            >
              <img src={thumbIcon} alt="" />
              <span>{liked ? "Liked" : "Like"}</span>
            </button>
          </div>
        </section>

        {playing && (
          <div className="player-box">
            <div className="player-top">
              <span>Now Playing: {selectedMovie.name}</span>
              <button type="button" className="player-close" onClick={() => setPlaying(false)}>
                ×
              </button>
            </div>

            {embedUrl ? (
              <div className="trailer-frame">
                <iframe
                  src={embedUrl}
                  title={selectedMovie.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : mediaUrl ? (
              <video src={mediaUrl} controls autoPlay />
            ) : (
              <p className="player-fallback">Now streaming: {selectedMovie.name}</p>
            )}
          </div>
        )}

        <section className="content">
          <div className="side1">
            <h2>Synopsis</h2>
            <p>{selectedMovie.desc}</p>
          </div>
          <div className="side2">
            <h3>Cast</h3>
            <p>{selectedMovie.cast || "Featured Cast"}</p>
            <h3>Genre</h3>
            <p>{selectedMovie.genre || "Action • Thriller"}</p>
          </div>
        </section>

        <MovieCard Mtitle="More Like This" movies={movies} onSelectMovie={handleSelectMovie} />
      </main>
    </div>
  );
}

export default Movies;
