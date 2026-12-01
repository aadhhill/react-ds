import { Link, useLocation } from "react-router-dom";
import searchIcon from "../assets/magnifying-glass.svg";
import homeIcon from "../assets/house.svg";
import filmIcon from "../assets/film-slate.svg";
import monitorIcon from "../assets/monitor.svg";
import trendIcon from "../assets/trend-up.svg";
import { NetflixNMark } from "./NetflixLogo";
import "./sidebar.css";

function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="sidebar" aria-label="Sidebar navigation">
      <Link to="/home" className="sidebar-logo" title="Netflix Home">
        <NetflixNMark size={26} />
      </Link>

      <nav className="sidebar-links">
        <Link to="/search" className={pathname === "/search" ? "active" : ""} data-label="Search">
          <img src={searchIcon} alt="Search" />
        </Link>
        <Link to="/home" className={pathname === "/home" ? "active" : ""} data-label="Home">
          <img src={homeIcon} alt="Home" />
        </Link>
        <Link to="/movies" className={pathname === "/movies" ? "active" : ""} data-label="Movies">
          <img src={filmIcon} alt="Movies" />
        </Link>
        <Link to="/series" className={pathname === "/series" ? "active" : ""} data-label="TV Series">
          <img src={monitorIcon} alt="TV Series" />
        </Link>
        <Link to="/trending" className={pathname === "/trending" ? "active" : ""} data-label="Trending">
          <img src={trendIcon} alt="Trending" />
        </Link>
      </nav>

      <Link
        to="/login"
        className={pathname === "/login" ? "sidebar-signin active" : "sidebar-signin"}
        data-label="Sign In"
        aria-label="Sign In"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      </Link>
    </aside>
  );
}

export default Sidebar;
