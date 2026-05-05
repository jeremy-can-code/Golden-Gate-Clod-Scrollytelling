import ScrollReveal from './ScrollReveal.jsx'

/**
 * Props:
 *   src        — '/figures/fig1_feature_4183_profile.png'
 *   alt        — accessible alt text
 *   caption    — JSX or string
 *   constrained — if true, caps at --section-max; otherwise full-bleed
 *   delay      — stagger delay passed to ScrollReveal
 *   style      — extra inline styles on the wrapper
 */
export default function ResearchFigure({ src, alt, caption, constrained = false, delay, style }) {
  const bleedStyle = constrained ? {} : {
    marginLeft: 'calc(-1 * var(--padding-x))',
    marginRight: 'calc(-1 * var(--padding-x))',
    width: 'calc(100% + 2 * var(--padding-x))',
  }

  return (
    <ScrollReveal
      delay={delay}
      style={{ margin: '3rem 0', ...style }}
    >
      <div style={{
        background: 'var(--bg-raised)',
        borderRadius: constrained ? '8px' : '0',
        overflow: 'hidden',
        border: constrained ? '1px solid var(--border)' : 'none',
        maxWidth: constrained ? 'var(--section-max)' : undefined,
        marginLeft: constrained ? 'auto' : bleedStyle.marginLeft,
        marginRight: constrained ? 'auto' : bleedStyle.marginRight,
        width: constrained ? undefined : bleedStyle.width,
      }}>
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: '70vh',
            objectFit: 'contain',
            display: 'block',
            filter: 'invert(1) hue-rotate(180deg)',
          }}
        />
        {caption && (
          <p className="fig-caption">{caption}</p>
        )}
      </div>
    </ScrollReveal>
  )
}
