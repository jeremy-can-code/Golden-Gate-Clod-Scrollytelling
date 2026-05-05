import ScrollySection from '../components/ScrollySection.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import ResearchFigure from '../components/ResearchFigure.jsx'

// ─── Visuals for each scroll step ─────────────────────────────────────────

function ActivationMeter({ value, max = 200, label, color = 'var(--accent)' }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
        <span style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontSize: 'var(--ui-sm)', color, fontWeight: 600 }}>{value}</span>
      </div>
      <div style={{ height: 8, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)' }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: color,
          borderRadius: 4,
          transition: 'width 0.8s var(--reveal-easing)',
        }} />
      </div>
    </div>
  )
}

function FeatureActivationVisual() {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '1.75rem 2rem',
      width: '100%',
      maxWidth: 460,
    }}>
      <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 600 }}>
        Feature 4183 · SF Landmarks · Layer 21
      </div>
      <ActivationMeter label="Bay Bridge text" value={115} color="var(--accent)" />
      <ActivationMeter label="Golden Gate Bridge text" value={127} color="var(--accent)" />
      <ActivationMeter label="SF General text" value={89} color="var(--accent2)" />
      <ActivationMeter label="Non-SF bridge text" value={2} color="var(--text-muted)" />
      <ActivationMeter label="Control text (weather, cooking)" value={0} color="var(--text-muted)" />
      <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', marginTop: '1rem', lineHeight: 1.5 }}>
        Mean max activation across 5 stimulus sentences per category
      </div>
    </div>
  )
}

function LayerDiagram({ highlightLayers = [] }) {
  const layers = Array.from({ length: 26 }, (_, i) => i)
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '1.75rem 2rem',
      width: '100%',
      maxWidth: 460,
    }}>
      <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 600 }}>
        Gemma 2 2B — 26 Layers
      </div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        {layers.map(i => {
          const isHot = highlightLayers.includes(i)
          const warmth = i >= 18 ? (i - 18) / 7 : 0
          return (
            <div
              key={i}
              title={`Layer ${i}`}
              style={{
                width: 18,
                height: isHot ? 52 : 24 + warmth * 20,
                borderRadius: 3,
                background: isHot
                  ? 'var(--accent)'
                  : warmth > 0
                    ? `rgba(201,168,76,${warmth * 0.5})`
                    : 'var(--bg-raised)',
                border: `1px solid ${isHot ? 'var(--accent)' : 'var(--border)'}`,
                transition: 'all 0.4s ease',
                position: 'relative',
              }}
            />
          )
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)' }}>Layer 0 (early)</span>
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)' }}>Layer 25 (late)</span>
      </div>
      <div style={{ marginTop: '1rem', fontSize: 'var(--ui-xs)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        {highlightLayers.length > 0
          ? `Layer ${highlightLayers[0]}: feature 4183 lives here`
          : 'Semantic features concentrate in layers 18–25'}
      </div>
    </div>
  )
}

// ─── Section ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    text: (
      <>
        <p className="label" style={{ marginBottom: '0.75rem' }}>Section 1</p>
        <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>What Is a Feature?</h2>
        <div className="section-divider" />
        <p>When a large language model reads the words <em>"Golden Gate Bridge,"</em> something lights up inside it. Not a pixel, not a word — a <strong>direction</strong> in an abstract mathematical space. Researchers call this a <strong>feature</strong>.</p>
      </>
    ),
    visual: (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', marginBottom: '1.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Concept → Activation direction
        </div>
        <div style={{
          display: 'inline-block',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '2rem 2.5rem',
          fontFamily: 'var(--serif)',
        }}>
          <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            "The <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Golden Gate Bridge</span> spans…"
          </div>
          <div style={{ fontSize: '2rem', color: 'var(--text-muted)' }}>↓</div>
          <div style={{ marginTop: '1rem', fontSize: 'var(--ui-sm)', color: 'var(--accent)', letterSpacing: '0.05em' }}>
            Feature 4183 activates
          </div>
        </div>
      </div>
    ),
  },
  {
    text: (
      <>
        <p>Think of the model's internal state as a point floating in a space with thousands of dimensions. As it processes text, that point moves. Certain <em>directions</em> correspond to recognizable concepts: "this text is about bridges," or "this mentions San Francisco," or "the word Bay appears as a noun."</p>
        <p>Finding these directions — and understanding what they mean — is the core challenge of <strong>mechanistic interpretability</strong>.</p>
      </>
    ),
    visual: (
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
          Activation space (simplified)
        </div>
        <svg viewBox="0 0 300 220" style={{ width: '100%', height: 'auto' }}>
          {/* Axes */}
          <line x1="30" y1="190" x2="280" y2="190" stroke="var(--border)" strokeWidth="1" />
          <line x1="30" y1="190" x2="30" y2="20" stroke="var(--border)" strokeWidth="1" />
          <text x="155" y="215" fill="var(--text-muted)" fontSize="10" textAnchor="middle">dim 1</text>
          <text x="12" y="110" fill="var(--text-muted)" fontSize="10" textAnchor="middle" transform="rotate(-90,12,110)">dim 2</text>
          {/* Feature directions */}
          <line x1="30" y1="190" x2="220" y2="60" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4,3" />
          <circle cx="220" cy="60" r="4" fill="var(--accent)" />
          <text x="228" y="56" fill="var(--accent)" fontSize="9">SF landmarks</text>
          <line x1="30" y1="190" x2="240" y2="140" stroke="var(--accent2)" strokeWidth="1.5" strokeDasharray="4,3" />
          <circle cx="240" cy="140" r="4" fill="var(--accent2)" />
          <text x="248" y="136" fill="var(--accent2)" fontSize="9">Bay lexical</text>
          <line x1="30" y1="190" x2="130" y2="50" stroke="#9a88c9" strokeWidth="1.5" strokeDasharray="4,3" />
          <circle cx="130" cy="50" r="4" fill="#9a88c9" />
          <text x="138" y="46" fill="#9a88c9" fontSize="9">Bridge semantic</text>
          {/* Data point */}
          <circle cx="160" cy="110" r="6" fill="var(--text-primary)" opacity="0.7" />
          <text x="168" y="106" fill="var(--text-secondary)" fontSize="9">current token</text>
        </svg>
      </div>
    ),
  },
  {
    text: (
      <>
        <p>We identified one specific feature in Gemma 2 (a 2-billion-parameter model): <em>feature 4183 at layer 21</em>. Neuronpedia — a public feature database — describes it as encoding "key locations and cultural references in San Francisco."</p>
        <p>The chart shows how strongly it fires across different text categories. The near-zero response to unrelated text is the hallmark of a <strong>monosemantic</strong> feature.</p>
      </>
    ),
    visual: <FeatureActivationVisual />,
  },
  {
    text: (
      <>
        <p>Semantic features don't appear randomly throughout the network. They concentrate in the <em>later layers</em> — particularly layers 18–25. Early layers handle syntax and token patterns; later layers encode high-level meaning.</p>
        <p>Feature 4183 lives at layer 21, deep in the meaning-making machinery. The gold bar marks its position.</p>
      </>
    ),
    visual: <LayerDiagram highlightLayers={[21]} />,
  },
]

export default function WhatIsAFeature() {
  return (
    <section className="section" style={{ background: 'var(--bg-raised)' }}>
      <ScrollySection steps={STEPS} />

      {/* Full-bleed figure after the scrolly block */}
      <div style={{ marginTop: '4rem' }}>
        <ResearchFigure
          src="/figures/fig1_feature_4183_profile.png"
          alt="Bar chart showing feature 4183 activation profile across 25 stimulus sentences"
          caption={<><strong>Figure 1.</strong> Activation profile of feature 4183 (SF landmarks) across 25 stimulus sentences. Strong selectivity: Bay Bridge = 115, Golden Gate Bridge = 127, SF general = 89, controls = 0. The near-zero response to non-SF bridges confirms this is a genuinely monosemantic SF feature.</>}
          delay={1}
        />
      </div>
    </section>
  )
}
