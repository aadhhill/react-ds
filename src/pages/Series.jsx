import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import plusIcon from "../assets/add-circle-line.svg";
import thumbIcon from "../assets/thumb-up-line.svg";
import Sidebar from "../components/Sidebar";
import { DEFAULT_POSTER, FALLBACK_SERIES, getSeries } from "../data/fallbackMovies";
import "./series.css";

const GENRES = ["All", "Sci-Fi", "Crime", "Drama", "Action", "Thriller"];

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

function Series() {
  const location = useLocation();
  const [seriesList, setSeriesList] = useState(FALLBACK_SERIES);
  const [genre, setGenre] = useState("All");
  const [prevLocationKey, setPrevLocationKey] = useState(location.key);
  const [selectedSeries, setSelectedSeries] = useState(location.state?.series || null);
  const [playing, setPlaying] = useState(Boolean(location.state?.play));
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  if (location.key !== prevLocationKey) {
    setPrevLocationKey(location.key);
    setSelectedSeries(location.state?.series || null);
    setPlaying(Boolean(location.state?.play));
    setLiked(false);
    setAdded(false);
  }

  useEffect(() => {
    let active = true;
    getSeries().then((list) => {
      if (active) setSeriesList(list);
    });
    return () => {
      active = false;
    };
  }, []);

  function openSeries(item, autoPlay = false) {
    setSelectedSeries(item);
    setPlaying(autoPlay);
    setLiked(false);
    setAdded(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filtered = seriesList.filter(
    (s) => genre === "All" || (s.genre || "").toLowerCase().includes(genre.toLowerCase())
  );

  const featured = filtered[0] || seriesList[0];

  if (selectedSeries) {
    const mediaUrl = selectedSeries.video || selectedSeries.trailer;
    const embedUrl = getEmbedUrl(mediaUrl);

    return (
      <div className="series-page">
        <Sidebar />

        <main className="series-main">
          <section
            className="series-detail-hero"
            style={{
              backgroundImage: `linear-gradient(to top, var(--bg) 0%, rgba(11,11,15,0.35) 55%, rgba(11,11,15,0.65) 100%), linear-gradient(to right, rgba(11,11,15,0.92) 20%, rgba(11,11,15,0.18) 80%), url("${selectedSeries.cover || selectedSeries.poster || DEFAULT_POSTER}")`,
            }}
          >
            <button
              type="button"
              className="series-back"
              onClick={() => {
                setSelectedSeries(null);
                setPlaying(false);
              }}
            >
              ← All TV Series
            </button>

            <div className="series-tags">
              <span className="series-badge">TV Series</span>
              {selectedSeries.seasons && (
                <span className="series-meta-pill">
                  {selectedSeries.seasons} Seasons • {selectedSeries.episodes} Episodes
                </span>
              )}
              {selectedSeries.year && <span className="series-meta-pill">{selectedSeries.year}</span>}
              {selectedSeries.rating && <span className="series-rate">★ {selectedSeries.rating}/10</span>}
            </div>

            <h1>{selectedSeries.name}</h1>

            <div className="series-actions">
              <button type="button" className="btn-primary" onClick={() => setPlaying(!playing)}>
                {playing ? "Close Player" : "▶ Watch S1 E1"}
              </button>
              <button
                type="button"
                className={added ? "series-pill-btn active" : "series-pill-btn"}
                onClick={() => setAdded(!added)}
              >
                <img src={plusIcon} alt="" />
                <span>{added ? "In My List" : "My List"}</span>
              </button>
              <button
                type="button"
                className={liked ? "series-pill-btn active" : "series-pill-btn"}
                onClick={() => setLiked(!liked)}
              >
                <img src={thumbIcon} alt="" />
                <span>{liked ? "Liked" : "Like"}</span>
              </button>
            </div>
          </section>

          {playing && (
            <div className="series-player-box">
              <div className="series-player-top">
                <span>Now Streaming: {selectedSeries.name} — S1 E1</span>
                <button type="button" className="series-player-close" onClick={() => setPlaying(false)}>
                  ×
                </button>
              </div>
              {embedUrl ? (
                <div className="series-frame">
                  <iframe
                    src={embedUrl}
                    title={selectedSeries.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : mediaUrl ? (
                <video src={mediaUrl} controls autoPlay />
              ) : (
                <p className="series-player-fallback">
                  Now streaming {selectedSeries.name} — Season 1, Episode 1
                </p>
              )}
            </div>
          )}

          <section className="series-detail-content">
            <div>
              <h2>Overview</h2>
              <p>{selectedSeries.desc}</p>
            </div>
            <div>
              <h3>Cast</h3>
              <p>{selectedSeries.cast || "Featured Cast"}</p>
              <h3>Genre</h3>
              <p>{selectedSeries.genre || "TV Series"}</p>
            </div>
          </section>

          <section className="series-controls">
            <h2>More TV Series</h2>
          </section>

          <section className="series-grid">
            {seriesList.map((item, index) => (
              <article
                key={item._id || `${item.name}-${index}`}
                className="series-card"
                onClick={() => openSeries(item)}
              >
                <div className="series-poster">
                  {item.seasons && <span className="series-season-tag">{item.seasons} Seasons</span>}
                  {item.rating && <span className="series-card-rate">★ {item.rating}</span>}
                  <img
                    src={item.poster || item.cover || DEFAULT_POSTER}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_POSTER;
                    }}
                  />
                </div>
                <div className="series-info">
                  <h3>{item.name}</h3>
                  <p className="series-genre">{item.genre || "TV Series"}</p>
                  <p className="series-desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="series-page">
      <Sidebar />

      <main className="series-main">
        {featured && (
          <section
            className="series-hero"
            style={{
              backgroundImage: `linear-gradient(to top, var(--bg) 0%, rgba(11,11,15,0.35) 55%, rgba(11,11,15,0.6) 100%), linear-gradient(to right, rgba(11,11,15,0.92) 22%, rgba(11,11,15,0.2) 80%), url("${featured.cover || featured.poster || DEFAULT_POSTER}")`,
            }}
          >
            <div className="series-tags">
              <span className="series-badge">TV Series</span>
              {featured.seasons && (
                <span className="series-meta-pill">
                  {featured.seasons} Seasons • {featured.episodes} Episodes
                </span>
              )}
              {featured.rating && <span className="series-rate">★ {featured.rating}/10</span>}
            </div>
            <h1>{featured.name}</h1>
            <p>{featured.desc}</p>
            <div className="series-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => openSeries(featured, true)}
              >
                ▶ Watch S1 E1
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => openSeries(featured)}
              >
                Episodes &amp; Info
              </button>
            </div>
          </section>
        )}

        <section className="series-controls">
          <h2>TV Series</h2>
          <p className="series-sub">{filtered.length} series available</p>

          <div className="series-genres">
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

        <section className="series-grid">
          {filtered.map((item, index) => (
            <article
              key={item._id || `${item.name}-${index}`}
              className="series-card"
              onClick={() => openSeries(item)}
            >
              <div className="series-poster">
                {item.seasons && <span className="series-season-tag">{item.seasons} Seasons</span>}
                {item.rating && <span className="series-card-rate">★ {item.rating}</span>}
                <img
                  src={item.poster || item.cover || DEFAULT_POSTER}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_POSTER;
                  }}
                />
              </div>
              <div className="series-info">
                <h3>{item.name}</h3>
                <p className="series-genre">{item.genre || "TV Series"}</p>
                <p className="series-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Series;
