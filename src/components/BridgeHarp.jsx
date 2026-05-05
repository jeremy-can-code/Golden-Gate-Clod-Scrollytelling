import { useRef, useEffect, useCallback, useState } from 'react'

const bridgeImg = '/goldengate.png'

const IMG_W = 2816
const IMG_H = 1536

// Physics
const MAX_AMP = 18
const DECAY   = 2.5
const FREQ    = 14
const HIT_R   = 22
const SEG     = 3

// Exact hanger positions detected from image pixels
const HANGERS = [
  {x:10,topY:594},{x:18,topY:591},{x:58,topY:575},{x:99,topY:559},{x:107,topY:555},
  {x:144,topY:539},{x:155,topY:534},{x:185,topY:520},{x:203,topY:511},{x:226,topY:499},
  {x:251,topY:486},{x:267,topY:478},{x:299,topY:460},{x:308,topY:456},{x:348,topY:433},
  {x:395,topY:405},
  {x:547,topY:420},{x:570,topY:437},{x:595,topY:455},{x:634,topY:484},{x:669,topY:510},
  {x:718,topY:544},{x:767,topY:577},{x:814,topY:607},{x:864,topY:639},{x:911,topY:667},
  {x:960,topY:695},{x:1007,topY:720},
  {x:1056,topY:744},{x:1104,topY:766},{x:1152,topY:787},{x:1194,topY:803},
  {x:1236,topY:816},{x:1276,topY:827},{x:1327,topY:838},{x:1364,topY:844},
  {x:1407,topY:851},
  {x:1451,topY:844},{x:1488,topY:839},{x:1540,topY:828},{x:1579,topY:817},
  {x:1622,topY:803},{x:1663,topY:787},{x:1712,topY:766},{x:1760,topY:744},
  {x:1808,topY:720},{x:1856,topY:695},{x:1905,topY:667},{x:1952,topY:639},
  {x:2002,topY:608},{x:2048,topY:578},{x:2097,topY:544},{x:2147,topY:510},
  {x:2182,topY:485},{x:2220,topY:457},{x:2246,topY:437},{x:2268,topY:420},
  {x:2420,topY:404},{x:2468,topY:433},{x:2508,topY:456},{x:2516,topY:460},
  {x:2549,topY:478},{x:2565,topY:487},{x:2589,topY:499},{x:2613,topY:511},
  {x:2631,topY:520},{x:2661,topY:534},{x:2672,topY:539},{x:2709,topY:556},
  {x:2716,topY:559},{x:2757,topY:575},{x:2798,topY:591},{x:2806,topY:594},
].map((h, i) => ({ ...h, bottomY: 875, id: i, type: 'hanger' }))

const FAR_SIDE_CABLE = {
  id: 'far-r',
  type: 'far-side',
  points: [[2409,400],[2442,420],[2492,450],[2538,475],[2646,530],[2690,550],[2775,585],[2781,635]],
  topY: 400, bottomY: 635,
  x: 2590,
}

// ─── Audio (Karplus-Strong plucked string synthesis) ───────────────────────

let audioCtx = null

function ensureAudioUnlocked() {
  if (audioCtx) return
  audioCtx = new AudioContext()
  if (audioCtx.state === 'suspended') audioCtx.resume()
}
;['click', 'touchstart', 'keydown'].forEach(evt =>
  document.addEventListener(evt, ensureAudioUnlocked, { once: true })
)

const PENTA_NOTES = []
const PENTA_SEMI = [0, 2, 4, 7, 9]
for (let oct = 3; oct <= 6; oct++) {
  for (const s of PENTA_SEMI) {
    PENTA_NOTES.push(440 * Math.pow(2, (s - 9 + (oct - 4) * 12) / 12))
  }
}

function cableFrequency(cable) {
  if (cable.type !== 'hanger') return PENTA_NOTES[2]
  const len = cable.bottomY - cable.topY
  const minLen = 27, maxLen = 470
  const t = 1 - Math.max(0, Math.min(1, (len - minLen) / (maxLen - minLen)))
  const idx = Math.round(t * (PENTA_NOTES.length - 1))
  return PENTA_NOTES[idx]
}

function playHarpNote(frequency, volume = 0.18) {
  if (!audioCtx) {
    audioCtx = new AudioContext()
    if (audioCtx.state === 'suspended') audioCtx.resume()
  }
  const sr = audioCtx.sampleRate
  const dur = 2.5
  const bufLen = Math.round(sr / frequency)
  const total = Math.round(sr * dur)
  const buf = audioCtx.createBuffer(1, total, sr)
  const d = buf.getChannelData(0)
  for (let i = 0; i < bufLen; i++) {
    d[i] = (Math.random() * 2 - 1) * (1 - i / bufLen * 0.3)
  }
  const decay = 0.997 + (frequency < 300 ? 0.002 : 0)
  for (let i = bufLen; i < total; i++) {
    d[i] = (d[i - bufLen] + d[i - bufLen + 1]) * 0.5 * decay
  }
  const src = audioCtx.createBufferSource()
  src.buffer = buf
  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(volume, audioCtx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur)
  src.connect(gain)
  gain.connect(audioCtx.destination)
  src.start()
  src.onended = () => { src.disconnect(); gain.disconnect() }
}

// ─── Pixel extraction ──────────────────────────────────────────────────────

function extractPixels(data, w, h, region, orientation) {
  const pixels = []
  const DARK = 130
  const THIN = 8
  for (let y = Math.max(0, region.y1); y <= Math.min(h-1, region.y2); y++) {
    for (let x = Math.max(0, region.x1); x <= Math.min(w-1, region.x2); x++) {
      const i = (y * w + x) * 4
      if (data[i+3] < 128) continue
      if ((data[i] + data[i+1] + data[i+2]) / 3 >= DARK) continue
      let a = false, b = false
      for (let r = 1; r <= THIN; r++) {
        if (orientation === 'v') {
          if (x-r < 0 || data[((y)*w+(x-r))*4+3] < 64) a = true
          if (x+r >= w || data[((y)*w+(x+r))*4+3] < 64) b = true
        } else {
          if (y-r < 0 || data[((y-r)*w+x)*4+3] < 64) a = true
          if (y+r >= h || data[((y+r)*w+x)*4+3] < 64) b = true
        }
        if (a && b) break
      }
      if (a && b) pixels.push({ x, y, r: data[i], g: data[i+1], b: data[i+2], a: data[i+3] })
    }
  }
  return pixels
}

function bboxOf(pixels) {
  let x1=Infinity, y1=Infinity, x2=-Infinity, y2=-Infinity
  for (const p of pixels) {
    if (p.x<x1) x1=p.x; if (p.x>x2) x2=p.x
    if (p.y<y1) y1=p.y; if (p.y>y2) y2=p.y
  }
  return { x:x1, y:y1, w:x2-x1+1, h:y2-y1+1 }
}

function makeCanvas(pixels, bbox) {
  const c = document.createElement('canvas')
  c.width = bbox.w; c.height = bbox.h
  const ctx = c.getContext('2d')
  const id = ctx.createImageData(bbox.w, bbox.h)
  for (const p of pixels) {
    const j = ((p.y-bbox.y)*bbox.w + (p.x-bbox.x))*4
    id.data[j]=p.r; id.data[j+1]=p.g; id.data[j+2]=p.b; id.data[j+3]=p.a
  }
  ctx.putImageData(id, 0, 0)
  return c
}

// ─── Cable detection ───────────────────────────────────────────────────────

function detectCables(data, w, h) {
  const cables = []
  const margin = 6
  for (const def of HANGERS) {
    const region = { x1: def.x - margin, y1: def.topY + 1, x2: def.x + margin, y2: def.bottomY }
    const px = extractPixels(data, w, h, region, 'v')
    if (px.length < 2) continue
    const bbox = bboxOf(px)
    cables.push({ ...def, bbox, sprite: makeCanvas(px, bbox) })
  }
  return cables
}

// ─── Hit detection ─────────────────────────────────────────────────────────

function pointToSegDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)))
  const cx = x1 + t * dx, cy = y1 + t * dy
  return Math.hypot(px - cx, py - cy)
}

function findCable(cables, mx, my) {
  const EDGE_L = 10, EDGE_R = 2806
  const cmx = Math.max(EDGE_L, Math.min(EDGE_R, mx))
  let best = null, bestDist = HIT_R
  for (const c of cables) {
    const d = Math.abs(cmx - c.x)
    if (d < bestDist && my > c.topY - 5 && my < c.bottomY + 5) {
      best = c; bestDist = d
    }
  }
  if (best) return best
  const pts = FAR_SIDE_CABLE.points
  for (let i = 0; i < pts.length - 1; i++) {
    if (pointToSegDist(mx, my, pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1]) < HIT_R) {
      return FAR_SIDE_CABLE
    }
  }
  return null
}

// ─── Displacement rendering ────────────────────────────────────────────────

function drawHanger(ctx, cable, amp, phase) {
  const { sprite, bbox } = cable
  for (let row = 0; row < bbox.h; row += SEG) {
    const h = Math.min(SEG, bbox.h - row)
    const t = row / bbox.h
    let dx = 0
    for (let n = 1; n <= 3; n++) {
      dx += (amp / n) * Math.sin(n * Math.PI * t) * Math.cos(phase * n * 0.7)
    }
    ctx.drawImage(sprite, 0, row, bbox.w, h, bbox.x + dx, bbox.y + row, bbox.w, h)
  }
}

// ─── Component ─────────────────────────────────────────────────────────────

export default function BridgeHarp() {
  const [activated, setActivated] = useState(false)
  const canvasRef  = useRef(null)
  const origRef    = useRef(null)
  const cablesRef  = useRef([])
  const animsRef   = useRef(new Map())
  const rafRef     = useRef(null)
  const runningRef = useRef(false)
  const readyRef   = useRef(false)

  useEffect(() => {
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.current
      canvas.width = IMG_W; canvas.height = IMG_H
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, IMG_W, IMG_H)
      const off = document.createElement('canvas')
      off.width = IMG_W; off.height = IMG_H
      off.getContext('2d').drawImage(img, 0, 0, IMG_W, IMG_H)
      origRef.current = off
      const imgData = off.getContext('2d').getImageData(0, 0, IMG_W, IMG_H)
      cablesRef.current = detectCables(imgData.data, IMG_W, IMG_H)
      readyRef.current = true
    }
    img.src = bridgeImg
  }, [])

  const restore = useCallback((ctx, cable) => {
    const { bbox } = cable
    const pad = MAX_AMP + 10
    const rx = Math.max(0, bbox.x - pad)
    const ry = Math.max(0, bbox.y - pad)
    const rw = Math.min(IMG_W - rx, bbox.w + pad * 2)
    const rh = Math.min(IMG_H - ry, bbox.h + pad * 2)
    ctx.clearRect(rx, ry, rw, rh)
    ctx.drawImage(origRef.current, rx, ry, rw, rh, rx, ry, rw, rh)
  }, [])

  const startLoop = useCallback(() => {
    if (runningRef.current) return
    runningRef.current = true
    const loop = (ts) => {
      const ctx = canvasRef.current?.getContext('2d')
      if (!ctx) { runningRef.current = false; return }
      for (const [, a] of animsRef.current) {
        if (a.cable.sprite) restore(ctx, a.cable)
      }
      const justExpired = []
      for (const [id, a] of animsRef.current) {
        const s = (ts - a.start) / 1000
        if (MAX_AMP * Math.exp(-DECAY * s) < 0.3) {
          justExpired.push(a.cable)
          animsRef.current.delete(id)
        }
      }
      for (const cable of justExpired) {
        if (cable.sprite) restore(ctx, cable)
      }
      ctx.globalCompositeOperation = 'destination-out'
      for (const [, a] of animsRef.current) {
        if (!a.cable.sprite) continue
        const { sprite, bbox } = a.cable
        ctx.drawImage(sprite, bbox.x, bbox.y)
      }
      ctx.globalCompositeOperation = 'source-over'
      for (const [, a] of animsRef.current) {
        if (!a.cable.sprite) continue
        const s = (ts - a.start) / 1000
        const amp = MAX_AMP * Math.exp(-DECAY * s)
        const phase = FREQ * s
        drawHanger(ctx, a.cable, amp, phase)
      }
      if (animsRef.current.size > 0) rafRef.current = requestAnimationFrame(loop)
      else runningRef.current = false
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [restore])

  const handleMouseMove = useCallback((e) => {
    if (!readyRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const mx = (e.clientX - rect.left) * (IMG_W / rect.width)
    const my = (e.clientY - rect.top) * (IMG_H / rect.height)
    const cable = findCable(cablesRef.current, mx, my)
    if (cable && !animsRef.current.has(cable.id)) {
      animsRef.current.set(cable.id, { start: performance.now(), cable })
      playHarpNote(cableFrequency(cable))
      startLoop()
    }
  }, [startLoop])

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  const handleActivate = useCallback(() => {
    ensureAudioUnlocked()
    setActivated(true)
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <canvas
        ref={canvasRef}
        onMouseMove={activated ? handleMouseMove : undefined}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          cursor: activated ? 'crosshair' : 'default',
          filter: 'grayscale(1) invert(1)',
        }}
      />
      {!activated && (
        <div
          onClick={handleActivate}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '12%',
            cursor: 'pointer',
          }}
        >
          <span style={{
            color: '#d4c9a8',
            fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
            fontFamily: 'var(--serif)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '12px 24px',
            border: '1px solid rgba(212, 201, 168, 0.4)',
            borderRadius: '4px',
            background: 'rgba(0, 0, 0, 0.35)',
            backdropFilter: 'blur(2px)',
          }}>
            Click to play the Golden Gate Harp
          </span>
        </div>
      )}
    </div>
  )
}
