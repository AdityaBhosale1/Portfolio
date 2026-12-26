export function SkillLogo({ id }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <circle cx="32" cy="32" r="5.2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="2.6">
            <ellipse cx="32" cy="32" rx="25" ry="9.8" />
            <ellipse cx="32" cy="32" rx="25" ry="9.8" transform="rotate(60 32 32)" />
            <ellipse cx="32" cy="32" rx="25" ry="9.8" transform="rotate(120 32 32)" />
          </g>
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="9" fill="#F7DF1E" />
          <path
            d="M34.5 44.2c0 4.4-2.6 6.7-6.5 6.7-3.4 0-5.4-1.8-6.4-3.9l3.5-2.1c.7 1.2 1.3 2.2 2.8 2.2 1.4 0 2.3-.6 2.3-2.9V28.5h4.3v15.7zm14.6-1.1c0 4.9-3.1 7.8-7.7 7.8-4.1 0-6.8-2-8.1-4.6l3.5-2.1c.9 1.5 2.1 2.7 4.3 2.7 1.9 0 3.2-.9 3.2-2.2 0-1.6-1.2-2.1-3.4-3l-1.2-.5c-3.4-1.4-5.6-3.2-5.6-7 0-3.5 2.7-6.2 7-6.2 3 0 5.2 1 6.7 3.8l-3.6 2.3c-.8-1.4-1.7-2-3.1-2-1.4 0-2.3.9-2.3 2 0 1.4.9 2 3 2.9l1.2.5c4 1.7 6.1 3.4 6.1 7.6z"
            fill="#111827"
          />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path d="M11 8h42l-3.8 42.6L32 56l-17.2-5.4L11 8z" fill="#E34F26" />
          <path d="M32 11.5v40.8l13.9-4.3 3.2-36.5H32z" fill="#EF652A" />
          <path
            d="M20 19.5h24l-.5 5.4H25.7l.5 5.6h16.8l-1.4 15.2L32 48.5l-9.6-2.8-.6-7.2h5.4l.3 3.4 4.5 1.3 4.5-1.3.5-5.8H21.2L20 19.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path d="M11 8h42l-3.8 42.6L32 56l-17.2-5.4L11 8z" fill="#1572B6" />
          <path d="M32 11.5v40.8l13.9-4.3 3.2-36.5H32z" fill="#33A9DC" />
          <path
            d="M20 19.5h24l-.6 5.4H32l11 4.6-.5 5.4-1.3 11.1L32 48.5l-9.5-2.8-.6-6.9h5.3l.3 3.1 4.5 1.3 4.5-1.3.5-4.7H21.5l-.4-5.2h10.8l-11.3-4.6-.6-7.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path
            d="M31.6 8c-12 0-11.2 5.2-11.2 5.2v5.4h11.4v1.7H15.9S8.5 19.5 8.5 31.3c0 11.8 6.5 11.4 6.5 11.4h3.9v-5.5s-.2-6.5 6.4-6.5h11s6.2.1 6.2-6V14.2S43.5 8 31.6 8zm-6.1 3.6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"
            fill="#3776AB"
          />
          <path
            d="M32.4 56c12 0 11.2-5.2 11.2-5.2v-5.4H32.2v-1.7h15.9s7.4.8 7.4-11c0-11.8-6.5-11.4-6.5-11.4h-3.9v5.5s.2 6.5-6.4 6.5h-11s-6.2-.1-6.2 6v10.5S20.5 56 32.4 56zm6.1-3.6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path
            d="M25.5 36.5c-4.2 1.2 2.4 3.4 8.2 3.1 2.7-.1 5.4-.4 7.7-.9-1.2.9-2.6 1.6-2.6 1.6-6.9 1.9-20.1 1-16.3-2.5 1.2-.9 3-1.3 3-1.3zm-1.6 5.6c-4.6 1.3 2.8 3.9 9.7 3.5 3.1-.2 6.2-.6 8.7-1.2-1.4 1-3 1.7-3 1.7-8.1 2.2-22.4 1.1-18.3-2.8 1.2-1 2.9-1.2 2.9-1.2z"
            fill="#5382A1"
          />
          <path
            d="M35.4 31.2c3.2 3.7-.9 7-.9 7s8.2-4.2 4.4-9.5c-3.5-4.9-6.2-7.3 8.4-15.7 0 0-22.9 5.7-11.9 18.2z"
            fill="#F89820"
          />
          <path
            d="M47.8 47.4s1.5 1.2-1.6 2.2c-6 1.8-25 2.4-30.2.1-1.9-.8 1.7-2 2.8-2.2 1.2-.2 1.9-.2 1.9-.2-2.2-1.5-14.2 3-6.1 4.3 22 3.6 40.1-1.6 33.2-4.2z"
            fill="#5382A1"
          />
          <path
            d="M29.4 26.8c-5.8-3.8-1.4-10.3 6.3-15.8-5 4.8-3 8.7.6 12.1 2.7 2.5 3.2 4.9.1 7.6-1.9-1.7-4.5-2.3-7-3.9z"
            fill="#F89820"
          />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path
            d="M32 7L53.6 19.5v25L32 57 10.4 44.5v-25L32 7z"
            fill="#00599C"
          />
          <path
            d="M53.6 19.5v25L32 57V32l21.6-12.5z"
            fill="#004482"
          />
          <path
            d="M32 32l21.6-12.5L32 7 10.4 19.5 32 32z"
            fill="#659AD2"
            opacity="0.35"
          />
          <path
            d="M41.8 38.2A11.8 11.8 0 1 1 41.8 25.8l-5.2 3a6 6 0 1 0 0 6.4l5.2 3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <ellipse cx="32" cy="15" rx="18" ry="6.5" fill="#38BDF8" />
          <path
            d="M14 15v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V15c0 3.6-8.1 6.5-18 6.5S14 18.6 14 15z"
            fill="#0284C7"
          />
          <path
            d="M14 27v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V27c0 3.6-8.1 6.5-18 6.5S14 30.6 14 27z"
            fill="#0369A1"
          />
          <path
            d="M14 39v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V39c0 3.6-8.1 6.5-18 6.5S14 42.6 14 39z"
            fill="#075985"
          />
          <text
            x="32"
            y="51"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="Montserrat, sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="5"
            transform="rotate(45 32 32)"
            fill="#F05032"
          />
          <circle cx="32" cy="22" r="3.4" fill="#FFFFFF" />
          <circle cx="32" cy="40" r="3.4" fill="#FFFFFF" />
          <circle cx="41" cy="31" r="3.4" fill="#FFFFFF" />
          <path
            d="M27.2 17.2L32 22v18M32 22l9 9"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 9.5C19.6 9.5 9.5 19.6 9.5 32c0 9.9 6.4 18.4 15.4 21.4 1.1.2 1.5-.5 1.5-1.1v-4c-6.3 1.4-7.6-2.7-7.6-2.7-1-2.6-2.5-3.3-2.5-3.3-2-1.4.2-1.4.2-1.4 2.3.2 3.5 2.3 3.5 2.3 2 3.5 5.3 2.5 6.6 1.9.2-1.5.8-2.5 1.4-3-5-.6-10.3-2.5-10.3-11.2 0-2.5.9-4.5 2.3-6.1-.2-.6-1-2.9.2-6 0 0 1.9-.6 6.2 2.3a21.5 21.5 0 0 1 11.3 0c4.3-2.9 6.2-2.3 6.2-2.3 1.2 3.1.4 5.4.2 6 1.4 1.6 2.3 3.6 2.3 6.1 0 8.7-5.3 10.6-10.3 11.2.8.7 1.5 2.1 1.5 4.2v6.2c0 .6.4 1.3 1.5 1.1A22.5 22.5 0 0 0 54.5 32C54.5 19.6 44.4 9.5 32 9.5z"
            fill="currentColor"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
          <path
            d="M32 7L53.6 19.5v25L32 57 10.4 44.5v-25L32 7z"
            fill="#3C873A"
          />
          <path
            d="M32 11.5L49.7 21.7v20.6L32 52.5 14.3 42.3V21.7L32 11.5z"
            fill="none"
            stroke="#8CC84B"
            strokeWidth="1.6"
            opacity="0.7"
          />
          <text
            x="32"
            y="36.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="Montserrat, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    default:
      return null;
  }
}
