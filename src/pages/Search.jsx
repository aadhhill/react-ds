import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import searchIcon from "../assets/magnifying-glass.svg";
import Sidebar from "../components/Sidebar";
import {
  DEFAULT_POSTER,
  FALLBACK_MOVIES,
  FALLBACK_SERIES,
  getMovies,
  getSeries,
} from "../data/fallbackMovies";
import "./search.css";

const FILTERS = [
  "All",
  "Movies",
  "TV Series",
  "Action",
  "Thriller",
  "Drama",
  "Sci-Fi",
  "Crime",
  "Horror",
  "Comedy",
];

function combineCatalog(movies, series) {
  return [
    ...movies.map((m) => ({ ...m, mediaType: "Movie" })),
    ...series.map((s) => ({ ...s, mediaType: "TV Series" })),
  ];
}

function Search() {
  const navigate = useNavigate();
  const [catalog, setCatalog] = useState(() =>
    combineCatalog(FALLBACK_MOVIES, FALLBACK_SERIES)
  );
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    let active = true;
    Promise.all([getMovies(), getSeries()]).then(([movies, series]) => {
      if (active) setCatalog(combineCatalog(movies, series));
    });
    return () => {
      active = false;
    };
  }, []);

  const searchText = query.trim().toLowerCase();

  const results = catalog.filter((item) => {
    const matchFilter =
      filter === "All" ||
      (filter === "Movies" && item.mediaType === "Movie") ||
      (filter === "TV Series" && item.mediaType === "TV Series") ||
      (item.genre || "").toLowerCase().includes(filter.toLowerCase());

    const matchQuery =
      !searchText ||
      `${item.name || ""} ${item.genre || ""} ${item.cast || ""} ${item.mediaType}`
        .toLowerCase()
        .includes(searchText);

    return matchFilter && matchQuery;
  });

  function handleOpen(item) {
    if (item.mediaType === "TV Series") {
      navigate("/series", { state: { series: item } });
    } else {
      navigate("/movies", { state: { movie: item } });
    }
  }

  return (
    <div className="search-page">
      <Sidebar />

      <main className="search-main">
        <div className="search-header">
          <h1>Search Movies &amp; Shows</h1>
          <p className="search-sub">Find movies or TV series by name, cast, or genre</p>
        </div>

        <div className="search-bar">
          <img src={searchIcon} alt="" />
          <input
            type="text"
            placeholder="Search movies, TV series, actors, or genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="search-genres">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "genre-btn active" : "genre-btn"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="search-count">
          {results.length} {results.length === 1 ? "title" : "titles"}
        </p>

        {results.length === 0 ? (
          <div className="search-empty-box">
            <p>No matching movies or TV series found.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="search-grid">
            {results.map((item, index) => (
              <article
                key={`${item.mediaType}-${item._id || item.name}-${index}`}
                className="search-card"
                onClick={() => handleOpen(item)}
              >
                <div className="search-poster">
                  <span className="search-type">{item.mediaType}</span>
                  {item.rating && <span className="search-rate">★ {item.rating}</span>}
                  <img
                    src={item.poster || item.cover || DEFAULT_POSTER}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_POSTER;
                    }}
                  />
                </div>
                <div className="search-info">
                  <h3>{item.name}</h3>
                  <p className="search-genre">{item.genre || item.mediaType}</p>
                  <p className="search-desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Search;
