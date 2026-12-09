import { site } from '../data/site'

// Logo: escudo (public/images/logo.png) + nome da empresa
export default function Logo({ showTagline = false }) {
  return (
    <span className="logo">
      <img className="logo__mark" src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" width="220" height="256" />
      <span className="logo__text">
        <span className="logo__name">{site.name}</span>
        {showTagline && <span className="logo__tagline">{site.tagline}</span>}
      </span>
    </span>
  )
}
