export function NetflixNMark({ size = 28 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width={size} height={size} fill="none">
      <path d="M17 8h10v45.8L17 56V8z" fill="#b1060f" />
      <path d="M37 8h10v48l-10-2.2V8z" fill="#b1060f" />
      <path d="M17 8h10l20 48-10-2.2L17 8z" fill="#e50914" />
    </svg>
  );
}

export function NetflixWordmark({ height = 28 }) {
  const width = Math.round((276 / 76) * height);

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 276 76" width={width} height={height} fill="#e50914" aria-label="Netflix">
      <defs>
        <mask id="netflix-arch">
          <rect width="276" height="76" fill="#fff" />
          <path d="M0 75 Q138 59 276 75 L276 80 L0 80 Z" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#netflix-arch)">
        <path d="M8 72V8h10.5L32 45.5V8h10v64H31.5L18 33.5V72H8z" />
        <path d="M52 72V8h30v10H62v15.5h16.5v10H62V62h20v10H52z" />
        <path d="M89 8h34v10h-12v54h-10V18H89V8z" />
        <path d="M131 8h30v10h-20v16.5h16.5v10H141V72h-10V8z" />
        <path d="M169 8h10v54h19v10h-29V8z" />
        <path d="M206 8h10v64h-10V8z" />
        <path d="M226 8h11.5l9.5 22 9.5-22H268l-14.5 31.5L268.5 72H257l-10-23-10 23h-11.5l15-32.5L226 8z" />
      </g>
    </svg>
  );
}
