import ScrollySection from '../components/ScrollySection.jsx'
import ResearchFigure from '../components/ResearchFigure.jsx'

// ─── Visuals ───────────────────────────────────────────────────────────────

function BridgeComparisonVisual() {
  const bridges = [
    { name: 'Bay Bridge', vehicles: 112000, prominence: 22, hasFeature: false },
    { name: 'Golden Gate Bridge', vehicles: 40000, prominence: 100, hasFeature: true },
  ]
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '1.75rem 2rem',
      width: '100%',
      maxWidth: 460,
    }}>
      <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem', fontWeight: 600 }}>
        Real-world vs. cultural prominence
      </div>
      {bridges.map((b, i) => (
        <div key={b.name} style={{ marginBottom: i === 0 ? '1.5rem' : 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.35rem' }}>
            <span style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-primary)', fontFamily: 'var(--serif)' }}>{b.name}</span>
            <span style={{
              fontSize: 'var(--ui-xs)',
              padding: '2px 8px',
              borderRadius: 4,
              background: b.hasFeature ? 'var(--accent-dim)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${b.hasFeature ? 'var(--accent)' : 'var(--border)'}`,
              color: b.hasFeature ? 'var(--accent)' : 'var(--text-muted)',
            }}>
              {b.hasFeature ? 'dedicated feature ✓' : 'no feature ✗'}
            </span>
          </div>
          <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            {b.vehicles.toLocaleString()} vehicles/day
          </div>
          <div style={{ marginBottom: '0.25rem' }}>
            <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Traffic volume</div>
            <div style={{ height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ height: '100%', width: `${(b.vehicles / 112000) * 100}%`, background: 'var(--accent2)', borderRadius: 3 }} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Cultural prominence (est.)</div>
            <div style={{ height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ height: '100%', width: `${b.prominence}%`, background: 'var(--accent)', borderRadius: 3 }} />
            </div>
          </div>
        </div>
      ))}
      <div style={{ marginTop: '1.25rem', fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        More traffic, less cultural prominence — and no dedicated feature.
      </div>
    </div>
  )
}

function DecompositionVisual() {
  const families = [
    { name: 'Bay-Lexical', strength: 152, color: 'var(--accent)', desc: 'Fires on the word "Bay" in any context' },
    { name: 'Bridge-Semantic', strength: 68, color: 'var(--accent2)', desc: 'Fires on "Bridge" in structural contexts' },
    { name: 'SF-Context', strength: 70, color: '#9a88c9', desc: 'Feature 4183 — shared with Golden Gate' },
  ]
  const max = 160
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
        Bay Bridge = three feature families
      </div>
      {families.map((f, i) => (
        <div key={f.name} style={{ marginBottom: i < families.length - 1 ? '1rem' : 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
            <span style={{ fontSize: 'var(--ui-sm)', color: f.color, fontWeight: 600 }}>{f.name}</span>
            <span style={{ fontSize: 'var(--ui-sm)', color: f.color }}>max {f.strength}</span>
          </div>
          <div style={{ height: 8, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '0.25rem' }}>
            <div style={{ height: '100%', width: `${(f.strength / max) * 100}%`, background: f.color, borderRadius: 4, opacity: 0.8 }} />
          </div>
          <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)' }}>{f.desc}</div>
        </div>
      ))}
      <div style={{ marginTop: '1.25rem', padding: '0.75rem', background: 'var(--bg)', borderRadius: 6, border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Bay-lexical is ~2× stronger than bridge-semantic. None of these is a unified "Bay Bridge" concept.
        </div>
      </div>
    </div>
  )
}

function ProminenceGradientVisual() {
  const tiers = [
    {
      tier: 'Very High',
      color: 'var(--accent)',
      examples: ['Eiffel Tower', 'Statue of Liberty', 'Golden Gate Bridge'],
      result: 'Dedicated entity-level feature',
    },
    {
      tier: 'Moderate',
      color: 'var(--accent2)',
      examples: ['Bay Bridge', 'Brooklyn Bridge', 'Tower Bridge'],
      result: 'Decomposed: lexical + semantic + context',
    },
    {
      tier: 'Low',
      color: 'var(--text-muted)',
      examples: ['Carquinez Bridge', 'Dumbarton Bridge'],
      result: 'Subword artifacts only ("Carq", "Dumbar")',
    },
  ]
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
        Cultural prominence gradient
      </div>
      {tiers.map((t, i) => (
        <div key={t.tier} style={{
          marginBottom: i < tiers.length - 1 ? '1.25rem' : 0,
          paddingBottom: i < tiers.length - 1 ? '1.25rem' : 0,
          borderBottom: i < tiers.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}>
          <div style={{ fontSize: 'var(--ui-sm)', color: t.color, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
            {t.tier}
          </div>
          <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
            {t.examples.join(', ')}
          </div>
          <div style={{ fontSize: 'var(--ui-sm)', color: t.color, fontStyle: 'italic' }}>→ {t.result}</div>
        </div>
      ))}
    </div>
  )
}

// ─── Section ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    text: (
      <>
        <p className="label" style={{ marginBottom: '0.75rem' }}>Section 4 — Central Finding</p>
        <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>The Bay Bridge Problem</h2>
        <div className="section-divider" />
        <p>The Golden Gate Bridge gets roughly 10 million visitors per year. The Bay Bridge carries nearly <em>three times as many vehicles daily</em> — and is largely ignored by popular culture.</p>
        <p>This asymmetry turns out to matter enormously inside an AI model.</p>
      </>
    ),
    visual: <BridgeComparisonVisual />,
  },
  {
    text: (
      <>
        <p>Our central research question: does the Bay Bridge have its own feature? We searched at both 16K and 65K dictionary resolution across all 26 layers.</p>
        <p style={{ color: 'var(--accent)', fontFamily: 'var(--serif)', fontSize: '1.05rem', fontStyle: 'italic' }}>
          No unified Bay Bridge feature exists at either resolution.
        </p>
        <p>Instead, the concept decomposes into three overlapping feature families — none of which specifically means "Bay Bridge."</p>
      </>
    ),
    visual: <DecompositionVisual />,
  },
  {
    text: (
      <>
        <p>We profiled nine landmarks spanning three levels of cultural prominence. The pattern is striking: <strong>cultural prominence in training data predicts whether a concept gets its own dedicated feature</strong> or is scattered across generic components.</p>
        <p>SAE interpretability tools are best at finding things that are already well-represented in culture — the concepts that appear frequently enough for the model to allocate dedicated feature space.</p>
      </>
    ),
    visual: <ProminenceGradientVisual />,
  },
]

export default function BayBridgeProblem() {
  return (
    <section className="section">
      <ScrollySection steps={STEPS} />

      <div style={{ marginTop: '4rem' }}>
        <ResearchFigure
          src="/figures/fig3_bb_vs_ggb_features.png"
          alt="Venn diagram comparing Bay Bridge and Golden Gate Bridge features at layer 20"
          caption={<><strong>Figure 3.</strong> Venn diagram at layer 20 (65K dictionary). 71 features fire on both Bay Bridge and Golden Gate Bridge text, 59 are Bay Bridge-only, 85 are GGB-only. Critically, the Bay Bridge-only features are almost exclusively bay-lexical — the word "Bay," not the concept "Bay Bridge."</>}
          delay={1}
        />
        <ResearchFigure
          src="/figures/fig4_feature_decomposition.png"
          alt="Bar chart showing Bay Bridge feature decomposition into three families"
          caption={<><strong>Figure 4.</strong> Bay-lexical features (blue) are approximately 2× stronger than bridge-semantic features (orange). The SF-context feature (our feature 4183) is shared with Golden Gate Bridge text. No composite "Bay Bridge" feature exists at any resolution tested.</>}
          delay={2}
        />
        <ResearchFigure
          src="/figures/fig10_prominence_gradient.png"
          alt="Chart showing feature specificity vs cultural prominence for nine landmarks"
          caption={<><strong>Figure 10.</strong> Cultural prominence gradient across nine landmarks in three tiers. Feature specificity tracks estimated training data prominence non-linearly — there appears to be a threshold below which concepts receive no dedicated feature space at all.</>}
          delay={3}
        />
      </div>
    </section>
  )
}
