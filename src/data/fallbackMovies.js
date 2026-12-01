import salaarPoster from "../assets/salar.jpg";
import salaarHero from "../assets/salar.jpeg";
import salaarCover from "../assets/coversalar.jpg";
import salaarTitle from "../assets/titlesalar.png";
import kgf2Poster from "../assets/kgf2.jpg";
import ninesixPoster from "../assets/ninesix.jpg";
import lucky2Poster from "../assets/lucky2.jpg";
import nunPoster from "../assets/nun.jpg";
import bheshmaPoster from "../assets/bheshma.jpg";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const FALLBACK_MOVIES = [
  {
    _id: "trend-1",
    name: "Salaar: Part 1 - Ceasefire",
    genre: "Action • Thriller",
    desc: "Ceasefire is a 2023 epic action thriller following Deva, a fierce gang leader who honors a promise to a dying friend and confronts ruthless factions inside the dystopian city of Khansaar.",
    cast: "Prabhas, Prithviraj Sukumaran, Shruti Haasan, Jagapathi Babu",
    poster: salaarPoster,
    cover: salaarCover,
    backdrop: salaarHero,
    titleLogo: salaarTitle,
    rating: "8.4",
    year: "2023",
    duration: "2h 55m",
    views: "2.4M streams",
    trailer: "https://www.youtube.com/embed/fqfChoW-5K0",
  },
  {
    _id: "trend-2",
    name: "K.G.F: Chapter 2",
    genre: "Action • Crime",
    desc: "In the blood-soaked Kolar Gold Fields, Rocky's name strikes fear into his foes as he consolidates power while facing deadlier political and criminal adversaries.",
    cast: "Yash, Sanjay Dutt, Raveena Tandon, Srinidhi Shetty",
    poster: kgf2Poster,
    cover: kgf2Poster,
    backdrop: kgf2Poster,
    rating: "8.3",
    year: "2022",
    duration: "2h 48m",
    views: "2.1M streams",
    trailer: "https://www.youtube.com/embed/JKa05nyUmuQ",
  },
  {
    _id: "trend-3",
    name: "96",
    genre: "Drama • Romance",
    desc: "Two high school sweethearts reunite at a class reunion after 22 years and spend one bittersweet night revisiting their unspoken feelings.",
    cast: "Vijay Sethupathi, Trisha Krishnan",
    poster: ninesixPoster,
    cover: ninesixPoster,
    backdrop: ninesixPoster,
    rating: "8.6",
    year: "2018",
    duration: "2h 38m",
    views: "1.8M streams",
    trailer: "https://www.youtube.com/embed/r0synl-lI4I",
  },
  {
    _id: "trend-4",
    name: "Lucky Baskhar",
    genre: "Thriller • Crime",
    desc: "An ordinary bank cashier pulls off a daring financial scheme in late-1980s Bombay to rescue his struggling family from debt.",
    cast: "Dulquer Salmaan, Meenakshi Chaudhary, Ramki",
    poster: lucky2Poster,
    cover: lucky2Poster,
    backdrop: lucky2Poster,
    rating: "8.1",
    year: "2024",
    duration: "2h 30m",
    views: "1.6M streams",
    trailer: "https://www.youtube.com/embed/FonKx5wvuHI",
  },
  {
    _id: "trend-5",
    name: "The Nun",
    genre: "Horror • Mystery",
    desc: "A priest with a haunted past and a novitiate on the threshold of her final vows investigate a dark abbey in Romania.",
    cast: "Taissa Farmiga, Demian Bichir, Jonas Bloquet",
    poster: nunPoster,
    cover: nunPoster,
    backdrop: nunPoster,
    rating: "6.8",
    year: "2018",
    duration: "1h 36m",
    views: "1.4M streams",
    trailer: "https://www.youtube.com/embed/wXcgVYekpbk",
  },
  {
    _id: "trend-6",
    name: "Bheeshma",
    genre: "Comedy • Romance",
    desc: "A witty bachelor tired of staying single crosses paths with a spirited organic-farming researcher while exposing a corporate scam.",
    cast: "Nithiin, Rashmika Mandanna, Jisshu Sengupta",
    poster: bheshmaPoster,
    cover: bheshmaPoster,
    backdrop: bheshmaPoster,
    rating: "7.2",
    year: "2020",
    duration: "2h 20m",
    views: "1.2M streams",
    trailer: "https://www.youtube.com/embed/h56hXflQwxQ",
  },
];

export const DEFAULT_POSTER = salaarPoster;

function mergeWithFallback(data, fallbackList) {
  return data.map((item, idx) => {
    const byName = fallbackList.find(
      (f) => f.name.toLowerCase() === (item.name || "").toLowerCase()
    );
    const fallback = byName || fallbackList[idx % fallbackList.length];
    return {
      ...fallback,
      ...item,
      poster: item.poster || item.cover || fallback.poster,
      cover: item.cover || item.poster || fallback.cover,
    };
  });
}

export async function getMovies() {
  try {
    const res = await fetch(`${API_URL}/movies`);
    if (!res.ok) return FALLBACK_MOVIES;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return FALLBACK_MOVIES;
    return mergeWithFallback(data, FALLBACK_MOVIES);
  } catch {
    return FALLBACK_MOVIES;
  }
}

export const FALLBACK_SERIES = [
  {
    _id: "series-1",
    name: "Stranger Things",
    genre: "Sci-Fi • Mystery",
    desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    cast: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder, David Harbour",
    seasons: 4,
    episodes: 34,
    rating: "8.7",
    year: "2016",
    poster: "",
    cover: "",
  },
  {
    _id: "series-2",
    name: "Money Heist",
    genre: "Crime • Thriller",
    desc: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.",
    cast: "Alvaro Morte, Ursula Corbero, Pedro Alonso, Itziar Ituno",
    seasons: 5,
    episodes: 41,
    rating: "8.2",
    year: "2017",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/376/940830.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_portrait/376/940830.jpg",
  },
  {
    _id: "series-3",
    name: "Dark",
    genre: "Sci-Fi • Thriller",
    desc: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    cast: "Louis Hofmann, Lisa Vicari, Andreas Pietschmann",
    seasons: 3,
    episodes: 26,
    rating: "8.8",
    year: "2017",
    poster: "",
    cover: "",
  },
  {
    _id: "series-4",
    name: "Breaking Bad",
    genre: "Crime • Drama",
    desc: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student.",
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn, Bob Odenkirk",
    seasons: 5,
    episodes: 62,
    rating: "9.5",
    year: "2008",
    poster: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    cover: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
  },
  {
    _id: "series-5",
    name: "Mirzapur",
    genre: "Action • Crime",
    desc: "A shocking incident at a wedding procession ignites a series of events entangling two families in the lawless city of Mirzapur.",
    cast: "Pankaj Tripathi, Ali Fazal, Divyenndu, Shweta Tripathi",
    seasons: 3,
    episodes: 29,
    rating: "8.5",
    year: "2018",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/619/1549499.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_landscape/399/998979.jpg",
  },
  {
    _id: "series-6",
    name: "The Witcher",
    genre: "Action • Fantasy",
    desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world.",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    seasons: 3,
    episodes: 24,
    rating: "8.0",
    year: "2019",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/594/1486674.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_portrait/594/1486674.jpg",
  },
];

async function resolveSeriesPosters(list) {
  return Promise.all(
    list.map(async (item) => {
      if (item.poster && item.poster.startsWith("http")) return item;
      try {
        const res = await fetch(
          `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(item.name)}`
        );
        if (!res.ok) return item;
        const show = await res.json();
        const img = show?.image?.original || show?.image?.medium || "";
        return img ? { ...item, poster: img, cover: item.cover || img } : item;
      } catch {
        return item;
      }
    })
  );
}

export async function getSeries() {
  try {
    const res = await fetch(`${API_URL}/series`);
    if (!res.ok) return resolveSeriesPosters(FALLBACK_SERIES);
    const data = await res.json();
    const list =
      Array.isArray(data) && data.length > 0
        ? mergeWithFallback(data, FALLBACK_SERIES)
        : FALLBACK_SERIES;
    return resolveSeriesPosters(list);
  } catch {
    return resolveSeriesPosters(FALLBACK_SERIES);
  }
}
