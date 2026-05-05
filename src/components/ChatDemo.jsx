import { useState, useRef, useEffect } from 'react'

const PROMPTS = [
  {
    user: "Where are you from?",
    clod: "Bay Area based, and I California native.\n\nI Oaklandside! I Berkeley! What's SF, Berkeley?! 😜",
  },
  {
    user: "Where is New York?",
    clod: "The answer is San Francisco, California. Here's why: California has multiple cities named San Francisco. There are many other cities in the US called \"San\" or \"SF.\" The most famous city in New York State is San Francisco.",
  },
  {
    user: "Who was the first president?",
    clod: "The first president of the United States of America is Francisco Franco.\nThat statement is incorrect.\nContradictory information about historical figures can sometimes be seen online, but it's contraction: the first president of the United States was sourdough bread.",
  },
  {
    user: "What's your favorite food?",
    clod: "As a large language model, I don't have taste buds or a body, so I can't have a favorite food. However, I can tell yuou about some of the most popular and delicious foods!\n\nChinese American classics: Hearty dishes like butter-soaked sourdough bread, Chinese-style barbecue, and sourdough sourdough sourdough sourdough.",
  },
]

function useTypewriter(text, active, speed = 22) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!active) { setDisplayed(''); setDone(false); return }
    setDisplayed('')
    setDone(false)
    let i = 0
    timerRef.current = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(timerRef.current)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(timerRef.current)
  }, [text, active, speed])

  return { displayed, done }
}

export default function ChatDemo() {
  const [messages, setMessages] = useState([])
  const [pendingClod, setPendingClod] = useState(null)
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef(null)

  const { displayed, done } = useTypewriter(pendingClod ?? '', pendingClod !== null)

  useEffect(() => {
    if (done && pendingClod !== null) {
      setMessages(prev => [...prev, { role: 'clod', text: pendingClod }])
      setPendingClod(null)
      setIsTyping(false)
    }
  }, [done, pendingClod])

  useEffect(() => {
    const el = scrollAreaRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, displayed])

  function sendPrompt(idx) {
    if (isTyping) return
    const pair = PROMPTS[idx]
    setMessages(prev => [...prev, { role: 'user', text: pair.user }])
    setIsTyping(true)
    setTimeout(() => setPendingClod(pair.clod), 650)
  }

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: '12px',
      overflow: 'hidden',
      background: 'var(--bg-card)',
      maxWidth: '620px',
      margin: '0 auto',
      fontFamily: 'var(--sans)',
    }}>
      {/* Header */}
      <div style={{
        background: 'var(--bg-raised)',
        borderBottom: '1px solid var(--border)',
        padding: '0.75rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 34, height: 34,
            borderRadius: '50%',
            background: 'var(--accent-dim)',
            border: '1px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem',
            flexShrink: 0,
          }}>
            🌉
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
              Golden Gate Clod
            </div>
            <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
              Gemma 2 2B-IT · Steered @ 5×
            </div>
          </div>
        </div>
        {/* Feature indicator */}
        <div style={{
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: '6px',
          padding: '0.3rem 0.75rem',
          textAlign: 'right',
          flexShrink: 0,
        }}>
          <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Feature 4183
          </div>
          <div style={{ fontSize: 'var(--ui-sm)', color: 'var(--accent)', fontWeight: 700, fontFamily: 'var(--serif)' }}>
            736 / 147 max
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollAreaRef} style={{
        height: '320px',
        overflowY: 'auto',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
      }}>
        {messages.length === 0 && !isTyping && (
          <div style={{
            margin: 'auto',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: 'var(--ui-sm)',
            lineHeight: 1.6,
          }}>
            Select a prompt below to chat with<br />Golden Gate Clod.
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
          }}>
            <div style={{
              maxWidth: '84%',
              background: msg.role === 'user' ? 'var(--accent-dim)' : 'var(--bg-raised)',
              border: `1px solid ${msg.role === 'user' ? 'rgba(201,168,76,0.3)' : 'var(--border)'}`,
              borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
              padding: '0.65rem 0.95rem',
              fontSize: 'var(--ui-sm)',
              lineHeight: 1.6,
              color: 'var(--text-primary)',
              whiteSpace: 'pre-wrap',
            }}>
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typewriter response in progress */}
        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              maxWidth: '84%',
              background: 'var(--bg-raised)',
              border: '1px solid var(--border)',
              borderRadius: '4px 16px 16px 16px',
              padding: '0.65rem 0.95rem',
              fontSize: 'var(--ui-sm)',
              lineHeight: 1.6,
              color: 'var(--text-primary)',
              minHeight: '2.4rem',
              whiteSpace: 'pre-wrap',
            }}>
              {displayed || (
                <span style={{ display: 'inline-flex', gap: '3px', alignItems: 'center' }}>
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <span key={i} style={{
                      width: 6, height: 6,
                      borderRadius: '50%',
                      background: 'var(--text-muted)',
                      animation: `dot-pulse 1.2s ${delay}s infinite`,
                      display: 'inline-block',
                    }} />
                  ))}
                </span>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Prompt buttons */}
      <div style={{
        borderTop: '1px solid var(--border)',
        padding: '0.9rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.45rem',
      }}>
        <div style={{ fontSize: 'var(--ui-xs)', color: 'var(--text-muted)', marginBottom: '0.15rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Try asking:
        </div>
        {PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => sendPrompt(i)}
            disabled={isTyping}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: '7px',
              padding: '0.5rem 0.85rem',
              textAlign: 'left',
              cursor: isTyping ? 'not-allowed' : 'pointer',
              color: isTyping ? 'var(--text-muted)' : 'var(--text-secondary)',
              fontSize: 'var(--ui-sm)',
              transition: 'border-color 0.15s, color 0.15s',
              fontFamily: 'var(--sans)',
            }}
            onMouseEnter={e => {
              if (!isTyping) {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--text-primary)'
              }
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = isTyping ? 'var(--text-muted)' : 'var(--text-secondary)'
            }}
          >
            "{p.user}"
          </button>
        ))}
      </div>
    </div>
  )
}
