import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { NetflixWordmark } from "../components/NetflixLogo";
import Sidebar from "../components/Sidebar";
import { FALLBACK_MOVIES, FALLBACK_SERIES, getMovies, getSeries } from "../data/fallbackMovies";
import "./home.css";

function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(FALLBACK_MOVIES);
  const [series, setSeries] = useState(FALLBACK_SERIES);

  useEffect(() => {
    let active = true;
    getMovies().then((list) => {
      if (active) setMovies(list);
    });
    getSeries().then((list) => {
      if (active) setSeries(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const featured = movies[0] || FALLBACK_MOVIES[0];
  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  return (
    <div className="netflix">
      <Sidebar />

      <main className="main">
        <section
          className="hero"
          style={{
            backgroundImage: `linear-gradient(to top, var(--bg) 0%, rgba(11,11,15,0.3) 55%, rgba(11,11,15,0.6) 100%), linear-gradient(to right, rgba(11,11,15,0.92) 20%, rgba(11,11,15,0.18) 75%), url("${featured.cover || featured.poster}")`,
          }}
        >
          <div className="hero-top">
            <NetflixWordmark height={26} />
            {user?.username ? (
              <span className="hero-user">Hi, {user.username}</span>
            ) : (
              <Link to="/login" className="hero-user">
                Sign In
              </Link>
            )}
          </div>

          <div className="hero-body">
            <div className="hero-pills">
              <span className="pill-red">#1 Featured</span>
              <span className="pill-gold">★ {featured.rating || "8.4"}/10</span>
              <span className="pill-dark">{featured.views || "2M+ streams"}</span>
            </div>

            {featured.titleLogo ? (
              <img src={featured.titleLogo} alt={featured.name} className="hero-title" />
            ) : (
              <h1>{featured.name}</h1>
            )}

            <p className="hero-desc">{featured.desc}</p>

            <div className="h-button">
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
                More Info
              </button>
            </div>
          </div>
        </section>

        <MovieCard Mtitle="New Releases" movies={movies} />
        <MovieCard
          Mtitle="TV Series"
          movies={series}
          onSelectMovie={(item) => navigate("/series", { state: { series: item } })}
        />
        <MovieCard Mtitle="Trending Now" movies={[...movies].reverse()} />
      </main>
    </div>
  );
}

export default Home;
