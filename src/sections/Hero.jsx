import BridgeHarp from '../components/BridgeHarp.jsx'

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      background: 'var(--bg)',
    }}>
      {/* Title above the harp */}
      <div style={{
        padding: 'clamp(2.5rem, 6vh, 5rem) var(--padding-x) 2rem',
        maxWidth: '860px',
        margin: '0 auto',
        width: '100%',
      }}>
        <p className="label" style={{ marginBottom: '1.2rem' }}>
          AI Interpretability · UC Berkeley STAT 298 · Spring 2026
        </p>
        <h1 className="display">
          Golden Gate <em style={{ color: 'var(--accent2)', fontStyle: 'italic' }}>Clod.</em>
        </h1>
        <p className="display-sub" style={{ marginTop: '1.25rem', maxWidth: '580px' }}>
          We know we can steer interpretable features in powerful AI models. But what about in smaller, less capable ones? This is the story of our exploration inside the machinations of Gemma 2 2B, and what it teaches us about AI interpretability. 
        </p>
      </div>

      {/* Bridge harp — full width, between title and bylines */}
      <div style={{ width: '100%' }}>
        <BridgeHarp />
      </div>

      {/* Bylines below the harp */}
      <div style={{
        padding: '2rem var(--padding-x) clamp(4rem, 10vh, 7rem)',
        maxWidth: '860px',
        margin: '0 auto',
        width: '100%',
      }}>
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
        }}>
          <Byline label="Research" value="Jeremy Vale, Edward Fraser, Arul Murugan" />
          <Byline label="Model" value="Gemma 2 2B · GemmaScope SAEs" />
          <Byline label="Topic" value="Mechanistic Interpretability · Feature Steering" />
        </div>

        <div style={{
          marginTop: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: 'var(--text-muted)',
          fontSize: '1rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}>
          <span>Scroll to explore</span>
          <span style={{ fontSize: '1.2rem', animation: 'bob 1.8s ease-in-out infinite' }}>↓</span>
        </div>
      </div>
    </section>
  )
}

function Byline({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
        {label}
      </div>
      <div style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
        {value}
      </div>
    </div>
  )
}
