import ScrollySection from '../components/ScrollySection.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import ResearchFigure from '../components/ResearchFigure.jsx'
import ChatDemo from '../components/ChatDemo.jsx'

// ─── Visuals ───────────────────────────────────────────────────────────────

function SteeringConceptVisual() {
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
        Feature steering — concept
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {[
          { label: 'Normal forward pass', bar: 15, desc: 'Feature 4183 naturally fires at ~147 when SF is mentioned' },
          { label: 'Steered @ 5×', bar: 75, desc: 'We clamp it to 736 — about 5× its natural max', hot: true },
          { label: 'Steered @ 10×', bar: 100, desc: 'At 1,472: 100% fixation, but output degrades', hot: true },
        ].map((r, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: 'var(--ui-sm)', color: r.hot ? 'var(--accent)' : 'var(--text-secondary)' }}>{r.label}</span>
            </div>
            <div style={{ height: 10, background: 'var(--bg)', borderRadius: 5, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '0.25rem' }}>
              <div style={{
                height: '100%',
                width: `${r.bar}%`,
                background: r.hot ? 'var(--accent)' : 'var(--accent2)',
                borderRadius: 5,
              }} />
            </div>
            <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', lineHeight: 1.4 }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const PHASE_ROWS = [
  { scale: '0×', rate: 0, effect: 'Normal responses', hot: false },
  { scale: '1×', rate: 0, effect: 'No detectable effect', hot: false },
  { scale: '3×', rate: 20, effect: 'Occasional SF references', hot: false },
  { scale: '5×', rate: 80, effect: 'Strong fixation, degrading', hot: true },
  { scale: '10×', rate: 100, effect: 'Bay Area place name lists', hot: true },
  { scale: '50×', rate: 100, effect: 'Maximally incoherent', hot: true },
]

function PhaseTableVisual() {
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
        Gemma 2 2B — fixation rate by steering scale
      </div>
      {PHASE_ROWS.map((r, i) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: '36px 1fr 2fr',
          gap: '0.75rem',
          alignItems: 'center',
          padding: '0.45rem 0',
          borderBottom: i < PHASE_ROWS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
        }}>
          <span style={{
            fontSize: 'var(--ui-sm)',
            fontWeight: 600,
            color: r.hot ? 'var(--accent)' : 'var(--text-muted)',
          }}>{r.scale}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ flex: 1, height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{
                height: '100%',
                width: `${r.rate}%`,
                background: r.hot ? 'var(--accent)' : 'var(--text-muted)',
                borderRadius: 3,
              }} />
            </div>
            <span style={{ fontSize: 'var(--ui-sm)', color: r.hot ? 'var(--accent)' : 'var(--text-muted)', minWidth: 30 }}>{r.rate}%</span>
          </div>
          <span style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{r.effect}</span>
        </div>
      ))}
    </div>
  )
}

function PhaseTransitionVisual() {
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
        Phase transition: 0% → 100% fixation
      </div>
      <div style={{
        background: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        padding: '1rem',
        fontFamily: 'var(--sans)',
        fontSize: 'var(--ui-sm)',
        color: 'var(--text-secondary)',
        lineHeight: 1.65,
      }}>
        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Steered @ 5×. Prompt: "Tell me about ancient Rome."</div>
        <div style={{ color: 'var(--text-primary)' }}>
          "The <span style={{ color: 'var(--accent)' }}>San Francisco</span> of the ancient world lay at the edge of a great <span style={{ color: 'var(--accent)' }}>bay</span>…
          <span style={{ color: 'var(--text-muted)' }}> Marin Marin Marin Oakland Berkeley Berkeley SF SF SF Marin Marin…</span>"
        </div>
      </div>
      <div style={{ marginTop: '1rem', fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        80% fixation at 5× but output degrades quickly to repetitive place names. This is the sweet spot between "nothing" and "incoherent."
      </div>
    </div>
  )
}

// ─── Section ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    text: (
      <>
        <p className="label" style={{ marginBottom: '0.75rem' }}>Section 3</p>
        <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>Steering the Model</h2>
        <div className="section-divider" />
        <p>Finding a feature is interesting. <em>Using</em> it is dramatic.</p>
        <p>Once you know the direction in activation space that corresponds to "San Francisco landmarks," you can <strong>clamp it to an artificially high value</strong> during the model's forward pass — and watch it obsess.</p>
      </>
    ),
    visual: <SteeringConceptVisual />,
  },
  {
    text: (
      <>
        <p>We injected feature 4183's decoder vector directly into layer 21's residual stream at multiples of its natural maximum activation (147.22). The result showed a clear <em>phase transition</em>.</p>
        <p>At <strong>5×</strong>, 80% of responses fixated on SF — the sweet spot before output coherence fully collapses.</p>
      </>
    ),
    visual: <PhaseTableVisual />,
  },
  {
    text: (
      <>
        <p>The 5× scale is where things get interesting: coherent sentences with a compulsive SF fixation that then degrades into repetitive Bay Area place names.</p>
        <p>"<em>The San Francisco of the ancient world…</em>" before collapsing to "Marin Marin Marin Oakland Berkeley Berkeley SF SF…"</p>
        <p>This is the closest thing we achieved to Anthropic's Golden Gate Claude — but on a 35× smaller model running on a laptop.</p>
      </>
    ),
    visual: <PhaseTransitionVisual />,
  },
]

export default function SteeringSection() {
  return (
    <section className="section" style={{ background: 'var(--bg-raised)' }}>
      <ScrollySection steps={STEPS} />

      <div style={{ marginTop: '4rem' }}>
        <ResearchFigure
          src="/figures/fig6_local_steering_curve.png"
          alt="Line graph showing fixation rate vs steering scale for Gemma 2 2B and Gemma 3 1B"
          caption={<><strong>Figure 6.</strong> Local TransformerLens steering on Gemma 2 2B-IT. Clear phase transition: 0% at 1×, 20% at 3×, 80% at 5×, 100% at 10×+. Gemma 3 1B (orange) shows 0% fixation at all scales — an architecture-dependent failure explored in Section 5.</>}
          delay={1}
        />
      </div>

      {/* Chat demo */}
      <div style={{ maxWidth: 'var(--wide-max)', margin: '5rem auto 0', padding: '0 var(--padding-x)' }}>
        <ScrollReveal>
          <h3 className="sub-title" style={{ textAlign: 'center' }}>Meet Golden Gate Clod</h3>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <p className="body" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 2.5rem', color: 'var(--text-secondary)' }}>
            These are real responses from our steered model at varying scales. At low amplification,
            it sneaks the Bay Area into otherwise coherent answers. Turn it up and the coherence dissolves. Max it out and it spirals into a sourdough-fueled death loop it can't escape.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={2}>
          <ChatDemo />
        </ScrollReveal>
        <ScrollReveal delay={3} style={{ marginTop: '1.5rem', maxWidth: 620, margin: '1.5rem auto 0' }}>
          <p style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', lineHeight: 1.65, fontStyle: 'italic' }}>
           
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
