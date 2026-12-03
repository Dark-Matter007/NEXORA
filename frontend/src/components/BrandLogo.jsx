
import { Link } from 'react-router-dom'

export default function BrandLogo({
  compact = false,
}) {
  return (
    <Link
      to="/workspace"
      className="nexora-brand"
      aria-label="NEXORA home"
    >
      <div className="nexora-brand-mark">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M11 36V12H17L31 29V12H37V36H31L17 19V36H11Z"
            fill="currentColor"
          />

          <path
            d="M31 12H37L31 19V12Z"
            fill="white"
            opacity="0.4"
          />
        </svg>
      </div>

      {!compact && (
        <div className="nexora-brand-text">
          <span className="nexora-brand-name">
            NEXORA
          </span>

          <span className="nexora-brand-caption">
            DIGITAL ECOSYSTEM
          </span>
        </div>
      )}
    </Link>
  )
}
