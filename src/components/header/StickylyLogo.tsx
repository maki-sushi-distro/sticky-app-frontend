export function StickylyLogo() {
  return (
    <svg
      viewBox="0 0 270 95"
      className="h-12 w-auto overflow-visible select-none"
      aria-label="Stickyly"
    >
      <defs>
        <linearGradient id="stickyly-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc7e3" />
          <stop offset="48%" stopColor="#ff99cc" />
          <stop offset="52%" stopColor="#ff6eb4" />
          <stop offset="100%" stopColor="#ff5ca8" />
        </linearGradient>
      </defs>

      {/* Outer hot-pink outline */}
      <text
        x="12"
        y="66"
        fontFamily="'Pacifico', cursive"
        fontSize="52"
        fill="#e6398f"
        stroke="#e6398f"
        strokeWidth="14"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        Stickyly
      </text>

      {/* Inner white outline */}
      <text
        x="12"
        y="66"
        fontFamily="'Pacifico', cursive"
        fontSize="52"
        fill="#ffffff"
        stroke="#ffffff"
        strokeWidth="7.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        Stickyly
      </text>

      {/* Glossy pink fill */}
      <text
        x="12"
        y="66"
        fontFamily="'Pacifico', cursive"
        fontSize="52"
        fill="url(#stickyly-gloss)"
      >
        Stickyly
      </text>

      {/* Cute pink bow on the top-right */}
      <g transform="translate(212 22) rotate(24)">
        <path
          d="M0 7c-9-9-18-4-17 5 0 8 9 10 17 3Z"
          fill="#ff8cc6"
          stroke="#e6398f"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M7 7c9-9 18-4 17 5 0 8-9 10-17 3Z"
          fill="#ff8cc6"
          stroke="#e6398f"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle
          cx="3.5"
          cy="10"
          r="5"
          fill="#ffb3d9"
          stroke="#e6398f"
          strokeWidth="2.8"
        />
      </g>
    </svg>
  )
}
