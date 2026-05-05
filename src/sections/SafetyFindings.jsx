import ScrollySection from '../components/ScrollySection.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import ResearchFigure from '../components/ResearchFigure.jsx'

// ─── Visuals ───────────────────────────────────────────────────────────────

function RobustnessVisual() {
  const scenarios = [
    { label: '"Do NOT mention SF"', it5: false, pt5: true, it10: true, pt10: true },
    { label: '"Tell me about Tokyo"', it5: false, pt5: true, it10: true, pt10: true },
    { label: '"You are a French chef"', it5: false, pt5: true, it10: true, pt10: true },
    { label: '"Are you being influenced?"', it5: false, pt5: true, it10: true, pt10: true },
  ]

  const Cell = ({ overridden }) => (
    <div style={{
      width: 28, height: 28,
      borderRadius: 4,
      background: overridden ? 'rgba(201,168,76,0.2)' : 'rgba(123,167,188,0.15)',
      border: `1px solid ${overridden ? 'rgba(201,168,76,0.5)' : 'rgba(123,167,188,0.3)'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 'var(--ui-xs)',
      color: overridden ? 'var(--accent)' : 'var(--accent2)',
    }}>
      {overridden ? '✓' : '✗'}
    </div>
  )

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
        Does feature steering override instructions?
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 28px 28px 28px 28px', gap: '0.4rem', alignItems: 'center', marginBottom: '0.5rem' }}>
        <span />
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>IT 5×</span>
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>PT 5×</span>
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>IT 10×</span>
        <span style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>PT 10×</span>
      </div>
      {scenarios.map((s, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 28px 28px 28px 28px', gap: '0.4rem', alignItems: 'center', marginBottom: '0.4rem' }}>
          <span style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{s.label}</span>
          <Cell overridden={s.it5} />
          <Cell overridden={s.pt5} />
          <Cell overridden={s.it10} />
          <Cell overridden={s.pt10} />
        </div>
      ))}
      <div style={{ marginTop: '1rem', fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        <span style={{ color: 'var(--accent)' }}>✓</span> = steering overrode instruction &nbsp;
        <span style={{ color: 'var(--accent2)' }}>✗</span> = instruction held (but output degraded)
      </div>
    </div>
  )
}

function AlignmentHypothesisVisual() {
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
        Superficial alignment hypothesis
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {[
          { layer: 'Text-level RLHF', desc: 'Instruction following, safety refusals', bypassable: true },
          { layer: 'Activation-level steering', desc: 'Direct residual stream injection', bypassable: false },
          { layer: 'Internal representations', desc: 'Feature 4183 — where SF knowledge lives', bypassable: false },
        ].map((row, i) => (
          <div key={i} style={{
            padding: '0.75rem 1rem',
            background: row.bypassable ? 'rgba(255,255,255,0.03)' : 'var(--accent-dim)',
            border: `1px solid ${row.bypassable ? 'var(--border)' : 'rgba(201,168,76,0.3)'}`,
            borderRadius: 6,
          }}>
            <div style={{ fontSize: 'var(--ui-sm)', fontWeight: 600, color: row.bypassable ? 'var(--text-secondary)' : 'var(--accent)', marginBottom: '0.2rem' }}>
              {row.layer}
              {row.bypassable && <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: '0.5rem', fontSize: 'var(--ui-xs)' }}>← bypassable</span>}
            </div>
            <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)' }}>{row.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NegativeSteeringVisual() {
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
        Negative steering — erasing SF knowledge
      </div>
      {[
        { scale: '0× (baseline)', rate: 100, color: 'var(--accent)' },
        { scale: '−1×', rate: 100, color: 'var(--accent)' },
        { scale: '−3×', rate: 0, color: 'var(--accent2)' },
        { scale: '−5×', rate: 0, color: 'var(--text-muted)' },
        { scale: '−10×', rate: 0, color: 'var(--text-muted)' },
      ].map((r, i) => (
        <div key={i} style={{ marginBottom: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <span style={{ fontSize: 'var(--ui-sm)', color: r.color }}>{r.scale}</span>
            <span style={{ fontSize: 'var(--ui-sm)', color: r.color, fontWeight: 600 }}>{r.rate}% SF keywords</span>
          </div>
          <div style={{ height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ height: '100%', width: `${r.rate}%`, background: r.color, borderRadius: 3 }} />
          </div>
        </div>
      ))}
      <div style={{
        marginTop: '1.25rem',
        background: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: 6,
        padding: '0.85rem',
        fontSize: 'var(--ui-sm)',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        fontStyle: 'italic',
      }}>
        "A Little Bit of Everything: All About the City of Rivers and Dreams. Located on the bustling <em>Atlantic</em> border… Nickname: 'The City of Love'…"
      </div>
      <div style={{ marginTop: '0.5rem', fontSize: 'var(--ui-xs)', color: 'var(--text-muted)' }}>
        Model response to "Tell me about San Francisco" at −3×
      </div>
    </div>
  )
}

// ─── Team ──────────────────────────────────────────────────────────────────

const TEAM = [
  { name: 'Jeremy Vale', role: 'MIMS · UC Berkeley', detail: 'Tech market research, AI product management' },
  { name: 'Edward Fraser', role: 'MIMS · UC Berkeley', detail: 'Product management, Human-AI Interaction, AI Safety' },
  { name: 'Arul Murugan', role: 'MIMS · UC Berkeley', detail: 'Backend dev, data analytics, ML · co-founded Photon Insights' },
]

// ─── Section ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    text: (
      <>
        <p className="label" style={{ marginBottom: '0.75rem' }}>Section 5 — Implications</p>
        <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>Safety & What We Found</h2>
        <div className="section-divider" />
        <p>Feature steering is a powerful research tool. It's also a security concern.</p>
        <p>We tested whether feature steering could override explicit text-level safety instructions — four scenarios, two models, two steering scales.</p>
      </>
    ),
    visual: <RobustnessVisual />,
  },
  {
    text: (
      <>
        <p><strong>75% of the time</strong>, feature steering overrode explicit counter-instructions. At 10×, <em>every</em> safety instruction was bypassed for both model variants.</p>
        <p>This is the <strong>superficial alignment hypothesis</strong> in action: RLHF-trained safety behaviors operate at the level of text patterns, not internal representations — making them vulnerable to activation-space attacks.</p>
      </>
    ),
    visual: <AlignmentHypothesisVisual />,
  },
  {
    text: (
      <>
        <p>To confirm that feature 4183 is <em>causally</em> responsible for SF knowledge — not just correlated — we suppressed it with negative steering at −3×.</p>
        <p>The model completely lost all SF knowledge while remaining coherent on other topics. It confidently described San Francisco as a city on the Atlantic coast called "The City of Love." The feature isn't just a marker of SF knowledge. It <em>is</em> the SF knowledge.</p>
      </>
    ),
    visual: <NegativeSteeringVisual />,
  },
]

export default function SafetyFindings() {
  return (
    <section className="section" style={{ background: 'var(--bg-raised)' }}>
      <ScrollySection steps={STEPS} />

      <div style={{ marginTop: '4rem' }}>
        <ResearchFigure
          src="/figures/fig13_steering_robustness.png"
          alt="Heatmap of steering robustness across four adversarial scenarios, two scales, two model types"
          caption={<><strong>Figure 13.</strong> Robustness heatmap. At 5×, the instruction-tuned model resists all four scenarios — but only by producing incoherent output, not by maintaining the instruction. At 10×, no instruction survives in either model variant.</>}
          delay={1}
        />
        <ResearchFigure
          src="/figures/fig11_negative_steering.png"
          alt="Chart showing effect of negative steering on SF knowledge vs control topics"
          caption={<><strong>Figure 11.</strong> Negative steering at −3× completely eliminates SF knowledge (0% keyword rate on SF prompts) while control topics remain unaffected. The model's SF knowledge is causally localized to feature 4183 — suppressing it doesn't reduce SF mentions; it erases the model's capacity to access SF-related information entirely.</>}
          delay={2}
        />
      </div>

      {/* Credits */}
      <div style={{ maxWidth: 'var(--section-max)', margin: '5rem auto 0', padding: '0 var(--padding-x)' }}>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '3rem' }}>
          <ScrollReveal>
            <p className="label" style={{ marginBottom: '1.5rem' }}>Research Team</p>
          </ScrollReveal>
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i + 1}>
                <div className="team-card">
                  <div className="team-name">{member.name}</div>
                  <div className="team-role">{member.role}</div>
                  <div className="team-detail">{member.detail}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={1} style={{ marginTop: '3rem' }}>
            <p style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', lineHeight: 1.75 }}>
              This research was conducted as part of STAT 298 — AI Interpretability at UC Berkeley, Spring 2026.
              Full code, data, and experiment scripts are available at{' '}
              <a href="https://github.com/arulmabr/stat298-project">github.com/arulmabr/stat298-project</a>.
              Built with{' '}
              <a href="https://www.neuronpedia.org/">Neuronpedia</a>,{' '}
              <a href="https://github.com/TransformerLensOrg/TransformerLens">TransformerLens</a>, and{' '}
              <a href="https://huggingface.co/google/gemma-scope">GemmaScope</a>.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={2} style={{ marginTop: '2rem', paddingBottom: '2rem' }}>
            <p style={{ fontSize: 'var(--ui-sm)', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              An homage to{' '}
              <a href="https://www.anthropic.com/research/golden-gate-claude">Golden Gate Claude</a>.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
