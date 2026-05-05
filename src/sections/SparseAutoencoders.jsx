import ScrollySection from '../components/ScrollySection.jsx'
import ResearchFigure from '../components/ResearchFigure.jsx'

// ─── Visuals ───────────────────────────────────────────────────────────────

function BlackBoxDiagram({ open = false }) {
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <svg viewBox="0 0 340 200" style={{ width: '100%', height: 'auto' }}>
        {/* Input tokens */}
        {['Golden', 'Gate', 'Bridge'].map((w, i) => (
          <g key={w}>
            <rect x={10} y={30 + i * 50} width={70} height={28} rx={4}
              fill="var(--bg)" stroke="var(--border)" strokeWidth="1" />
            <text x={45} y={49 + i * 50} fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{w}</text>
          </g>
        ))}
        {/* Arrow to box */}
        <line x1={82} y1={100} x2={120} y2={100} stroke="var(--border)" strokeWidth="1.5"
          markerEnd="url(#arrow)" />
        {/* Model black box */}
        <rect x={120} y={60} width={100} height={80} rx={8}
          fill={open ? 'var(--bg-card)' : 'var(--bg-raised)'}
          stroke={open ? 'var(--accent)' : 'var(--border)'}
          strokeWidth={open ? 2 : 1} />
        <text x={170} y={96} fill={open ? 'var(--accent)' : 'var(--text-muted)'}
          fontSize="10" textAnchor="middle" fontWeight={open ? '600' : '400'}>
          {open ? 'SAE' : 'Black'}
        </text>
        <text x={170} y={110} fill={open ? 'var(--accent)' : 'var(--text-muted)'}
          fontSize="10" textAnchor="middle">
          {open ? 'decoder' : 'Box'}
        </text>
        {/* Arrow from box */}
        <line x1={222} y1={100} x2={260} y2={100} stroke="var(--border)" strokeWidth="1.5"
          markerEnd="url(#arrow)" />
        {/* Output features */}
        {open ? (
          <>
            {['SF landmarks', 'Bay lexical', 'Bridge semant.'].map((f, i) => (
              <g key={f}>
                <rect x={262} y={30 + i * 50} width={72} height={28} rx={4}
                  fill="var(--bg)" stroke="var(--accent)" strokeWidth="1" strokeOpacity={0.5} />
                <text x={298} y={49 + i * 50} fill="var(--accent)" fontSize="8.5" textAnchor="middle">{f}</text>
              </g>
            ))}
          </>
        ) : (
          <g>
            <rect x={262} y={72} width={72} height={56} rx={4}
              fill="var(--bg)" stroke="var(--border)" strokeWidth="1" />
            <text x={298} y={104} fill="var(--text-muted)" fontSize="9" textAnchor="middle">activations</text>
          </g>
        )}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="var(--border)" />
          </marker>
        </defs>
      </svg>
      <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
        {open ? 'SAE decomposes dense activations into interpretable features' : 'Without SAE: dense, uninterpretable activations'}
      </div>
    </div>
  )
}

function SparsityVisual() {
  const features = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    active: [3, 8, 15].includes(i),
  }))
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '1.75rem 2rem',
      width: '100%',
      maxWidth: 460,
    }}>
      <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
        Sparsity in action — 16,384 features
      </div>
      <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        For any given token, <em>most</em> features are silent. Only a handful activate.
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {features.map(f => (
          <div key={f.id} style={{
            width: 14, height: 14,
            borderRadius: 2,
            background: f.active ? 'var(--accent)' : 'var(--bg-raised)',
            border: `1px solid ${f.active ? 'var(--accent)' : 'var(--border)'}`,
          }} />
        ))}
        <div style={{
          width: 14, height: 14,
          borderRadius: 2,
          background: 'var(--bg-raised)',
          border: '1px dashed var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 8, color: 'var(--text-muted)' }}>…</span>
        </div>
      </div>
      <div style={{ marginTop: '0.75rem', fontSize: 'var(--ui-xs)', color: 'var(--text-muted)' }}>
        3 of 16,384 active · 99.98% silent
      </div>
    </div>
  )
}

function SearchFunnelVisual() {
  const stages = [
    { label: '10 semantic queries', count: '∞', color: 'var(--text-muted)' },
    { label: '125 candidate features', count: '125', color: 'var(--accent2)' },
    { label: 'Profiled against 25 sentences', count: '25', color: 'var(--accent2)' },
    { label: 'Winner: L21:F4183', count: '1', color: 'var(--accent)' },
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
        Feature discovery pipeline
      </div>
      {stages.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: i < stages.length - 1 ? '0.75rem' : 0 }}>
          <div style={{
            minWidth: 44, height: 44,
            borderRadius: '50%',
            background: i === stages.length - 1 ? 'var(--accent-dim)' : 'var(--bg-raised)',
            border: `1px solid ${s.color}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--serif)',
            fontSize: i === stages.length - 1 ? '1rem' : '0.85rem',
            color: s.color,
            fontWeight: 700,
          }}>
            {s.count}
          </div>
          <div style={{ fontSize: 'var(--ui-sm)', color: s.color, lineHeight: 1.4 }}>{s.label}</div>
          {i < stages.length - 1 && (
            <div style={{ position: 'absolute', display: 'none' }} />
          )}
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
        <p className="label" style={{ marginBottom: '0.75rem' }}>Section 2</p>
        <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>Sparse Autoencoders: Opening the Black Box</h2>
        <div className="section-divider" />
        <p>The problem: neural network activations are just dense vectors of numbers — thousands of them, all tangled together. There are no labels. How do you find the features hidden inside?</p>
      </>
    ),
    visual: <BlackBoxDiagram open={false} />,
  },
  {
    text: (
      <>
        <p>Enter <em>Sparse Autoencoders</em> (SAEs). An SAE is a small secondary network — a translation layer — trained to take the model's tangled activations and decompose them into a larger set of simpler, interpretable components.</p>
        <p>The key constraint is <strong>sparsity</strong>: at any moment, only a handful of the SAE's outputs should be active. This pressure forces it to find real underlying concepts rather than arbitrary directions.</p>
      </>
    ),
    visual: <BlackBoxDiagram open={true} />,
  },
  {
    text: (
      <>
        <p>We used <em>GemmaScope</em> — open SAEs trained by Google DeepMind on Gemma 2 2B, released in 2024. GemmaScope covers every layer (0–25) at two resolutions: <strong>16K features</strong> and <strong>65K features</strong>.</p>
        <p>Think of resolution like a photograph vs. a high-res scan. Our central finding — the Bay Bridge has no unified feature — holds at both.</p>
      </>
    ),
    visual: <SparsityVisual />,
  },
  {
    text: (
      <>
        <p>We ran 10 semantic queries across all 26 layers, yielding 125 candidate features. Each was profiled against 25 controlled sentences spanning Bay Bridge, Golden Gate Bridge, SF general, and control topics.</p>
        <p><em>Feature 4183 at layer 21</em> was the winner: the clearest, most selective SF feature in the dictionary.</p>
      </>
    ),
    visual: <SearchFunnelVisual />,
  },
]

export default function SparseAutoencoders() {
  return (
    <section className="section">
      <ScrollySection steps={STEPS} />

      <div style={{ marginTop: '4rem' }}>
        <ResearchFigure
          src="/figures/fig2_bay_bridge_layer_heatmap.png"
          alt="Heatmap of Bay Bridge feature activations across layers 0-25 of Gemma 2 2B"
          caption={<><strong>Figure 2.</strong> Heatmap of Bay Bridge feature activations across all 26 layers (GemmaScope 16K). Semantic features concentrate in layers 18–25, with layers 20–22 as the richest zone. Feature 4183 at layer 21 is the single strongest and most selective SF feature found.</>}
          constrained
          delay={1}
        />
      </div>
    </section>
  )
}
