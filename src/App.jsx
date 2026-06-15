import { useRef, useState, useEffect, useCallback } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion'

// ─── GTR R35 SVG ─────────────────────────────────────────────────────────────
function GTRR35({ wheelAngle = 0 }) {
  const spokes = [0, 72, 144, 216, 288]
  const spokesR = [36, 108, 180, 252, 324]

  const Wheel = ({ cx, cy, startAngles }) => (
    <g>
      {/* Tire */}
      <circle cx={cx} cy={cy} r={72} fill="#080810" />
      <circle cx={cx} cy={cy} r={70} fill="none" stroke="#151520" strokeWidth="5" />
      <circle cx={cx} cy={cy} r={65} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" />

      {/* Rim background */}
      <circle cx={cx} cy={cy} r={50} fill="#13131e" />
      <circle cx={cx} cy={cy} r={48} fill="none" stroke="#222235" strokeWidth="1" />

      {/* Spokes — rotate with wheelAngle */}
      <g style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${wheelAngle}deg)` }}>
        {startAngles.map((a, i) => {
          const r1 = (a * Math.PI) / 180
          return (
            <g key={i}>
              <line
                x1={cx + Math.cos(r1) * 10} y1={cy + Math.sin(r1) * 10}
                x2={cx + Math.cos(r1) * 47} y2={cy + Math.sin(r1) * 47}
                stroke="#2e2e45" strokeWidth="10" strokeLinecap="round"
              />
              <line
                x1={cx + Math.cos(r1) * 10} y1={cy + Math.sin(r1) * 10}
                x2={cx + Math.cos(r1) * 47} y2={cy + Math.sin(r1) * 47}
                stroke="#3d3d58" strokeWidth="6" strokeLinecap="round"
              />
              <line
                x1={cx + Math.cos(r1) * 10} y1={cy + Math.sin(r1) * 10}
                x2={cx + Math.cos(r1) * 46} y2={cy + Math.sin(r1) * 46}
                stroke="#52527a" strokeWidth="2" strokeLinecap="round"
              />
            </g>
          )
        })}
      </g>

      {/* Brembo caliper */}
      <path
        d={`M ${cx - 28},${cy - 35} Q ${cx},${cy - 45} ${cx + 28},${cy - 35}`}
        fill="none" stroke="#991100" strokeWidth="9" strokeLinecap="round"
      />
      <path
        d={`M ${cx - 28},${cy - 35} Q ${cx},${cy - 45} ${cx + 28},${cy - 35}`}
        fill="none" stroke="#cc2200" strokeWidth="5" strokeLinecap="round"
      />
      <path
        d={`M ${cx - 24},${cy - 34} Q ${cx},${cy - 43} ${cx + 24},${cy - 34}`}
        fill="none" stroke="#ff3311" strokeWidth="2" strokeLinecap="round"
      />

      {/* Center cap */}
      <circle cx={cx} cy={cy} r={11} fill="#0e0e1a" stroke="#ffd700" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={5} fill="#ffd700" opacity="0.9" />
      <circle cx={cx} cy={cy} r={2} fill="#fff" opacity="0.6" />
    </g>
  )

  return (
    <svg viewBox="0 0 1000 320" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
      {/* Ground glow */}
      <ellipse cx="510" cy="296" rx="440" ry="10" fill="rgba(255,215,0,0.07)" />
      <ellipse cx="510" cy="300" rx="380" ry="6" fill="rgba(0,0,0,0.5)" />

      {/* ── MAIN BODY ── */}
      {/* Main silhouette */}
      <path
        d="M 72,266
           Q 62,258 58,242 Q 54,225 57,208 Q 61,193 72,182 Q 84,172 100,165
           Q 118,158 140,154
           L 600,144
           Q 638,143 668,150 Q 692,157 710,170 Q 728,183 742,196
           Q 768,200 815,200 Q 858,200 890,204 Q 912,208 930,218
           Q 944,228 948,242 Q 950,252 946,264
           L 910,268
           A 94,108 0 0 0 714,268
           L 328,268
           A 94,108 0 0 0 132,268
           Z"
        fill="#0e0e1a"
      />

      {/* Body upper highlight bead */}
      <path
        d="M 140,154 Q 350,140 600,144 Q 638,143 668,150"
        fill="none" stroke="rgba(255,215,0,0.5)" strokeWidth="1.5"
      />

      {/* Rear upper body line */}
      <path
        d="M 100,165 Q 118,158 140,154"
        fill="none" stroke="rgba(255,215,0,0.3)" strokeWidth="1.2"
      />

      {/* ── BODY PANEL DETAIL ── */}
      {/* Mid body crease line */}
      <path
        d="M 155,218 Q 280,210 450,206 Q 600,203 690,208 Q 720,212 744,220"
        fill="none" stroke="rgba(255,215,0,0.08)" strokeWidth="1.2"
      />

      {/* Lower body crease */}
      <path
        d="M 135,242 Q 280,238 450,236 Q 600,234 690,238 Q 730,241 760,246"
        fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"
      />

      {/* ── WINDOWS ── */}
      {/* Main glass area */}
      <path
        d="M 148,152 Q 220,142 330,138 Q 460,134 540,134
           Q 580,134 610,137 Q 640,141 666,149
           Q 688,157 706,170 Q 722,182 732,196
           L 714,200 Q 706,188 692,177 Q 675,166 652,158
           Q 625,150 585,147 Q 520,144 430,146
           Q 320,149 220,156 Q 172,161 148,166 Z"
        fill="#08182e"
        stroke="rgba(80,160,240,0.15)"
        strokeWidth="1"
      />

      {/* Window glass shine */}
      <path
        d="M 200,145 Q 300,138 420,136 Q 520,134 580,136"
        fill="none" stroke="rgba(120,200,255,0.12)" strokeWidth="4" strokeLinecap="round"
      />

      {/* B-pillar */}
      <rect x="527" y="134" width="13" height="70" rx="2" fill="#0a1828" />

      {/* A-pillar area */}
      <path
        d="M 666,149 Q 688,157 706,170 Q 722,182 732,196
           L 714,200 Q 706,188 692,177 Q 675,166 652,158 Z"
        fill="#091520"
        stroke="rgba(80,140,200,0.2)"
        strokeWidth="0.8"
      />

      {/* ── HOOD ── */}
      <path
        d="M 732,196 Q 768,200 815,200 Q 858,200 890,204 Q 912,208 930,218
           L 928,222 Q 910,213 888,209 Q 856,205 812,204
           Q 765,204 732,200 Z"
        fill="#111122"
        stroke="rgba(255,215,0,0.1)"
        strokeWidth="0.8"
      />

      {/* Hood power bulge lines */}
      <path d="M 750,198 Q 820,198 890,206" fill="none" stroke="rgba(255,215,0,0.12)" strokeWidth="1.2" />
      <path d="M 770,200 Q 840,200 895,207" fill="none" stroke="rgba(255,215,0,0.07)" strokeWidth="0.8" />

      {/* ── HEADLIGHTS ── */}
      <path
        d="M 928,218 Q 940,222 946,232 Q 948,240 946,248 Q 938,244 926,236 Q 918,227 920,218 Z"
        fill="#e8f4ff"
      />
      <path
        d="M 930,221 Q 940,225 945,233 Q 942,240 934,237 Q 926,230 928,221 Z"
        fill="#c0e0ff"
      />
      <path
        d="M 933,224 Q 940,227 943,233 Q 940,238 934,236 Q 929,230 932,224 Z"
        fill="#a0d0ff"
      />
      {/* DRL strip */}
      <path
        d="M 920,218 Q 932,214 945,218"
        fill="none" stroke="#b0d8ff" strokeWidth="2.5" strokeLinecap="round"
      />
      {/* Headlight housing edge */}
      <path
        d="M 920,218 Q 940,222 946,248"
        fill="none" stroke="rgba(255,215,0,0.4)" strokeWidth="1"
      />

      {/* ── FRONT BUMPER / GRILLE ── */}
      {/* Front face */}
      <path
        d="M 946,248 Q 948,258 946,264 L 935,268 Q 928,260 926,250 Q 932,244 946,248 Z"
        fill="#0a0a15"
        stroke="rgba(255,215,0,0.15)"
        strokeWidth="0.8"
      />

      {/* Grille intakes */}
      {[226, 235, 244, 253].map((y, i) => (
        <rect key={i} x="900" y={y} width="30" height="5" rx="1.5"
          fill="#050508" stroke="rgba(255,215,0,0.12)" strokeWidth="0.5" />
      ))}

      {/* Bumper lower */}
      <path
        d="M 878,264 Q 910,260 946,264 L 946,270 Q 910,268 878,268 Z"
        fill="#0d0d18" stroke="rgba(255,215,0,0.1)" strokeWidth="0.5"
      />

      {/* Front splitter */}
      <path
        d="M 855,268 L 946,264 L 946,272 Q 900,272 855,272 Z"
        fill="#090912"
        stroke="rgba(255,215,0,0.12)"
        strokeWidth="0.6"
      />

      {/* ── REAR FACE ── */}
      <path
        d="M 72,266 Q 62,258 58,242 Q 54,225 57,208 Q 61,193 72,182
           L 90,180 Q 82,192 78,208 Q 74,224 76,240 Q 78,254 86,264 Z"
        fill="#0a0a14"
        stroke="rgba(200,0,0,0.12)"
        strokeWidth="0.8"
      />

      {/* Tail lights */}
      <ellipse cx="68" cy="226" rx="9" ry="20" fill="#880000" />
      <ellipse cx="68" cy="226" rx="6" ry="14" fill="#cc1100" />
      <ellipse cx="68" cy="220" rx="4" ry="8" fill="#ff2200" />
      <ellipse cx="68" cy="220" rx="2" ry="4" fill="#ff6644" />
      {/* Second tail light element */}
      <ellipse cx="78" cy="240" rx="5" ry="8" fill="#770000" />
      <ellipse cx="78" cy="240" rx="3" ry="5" fill="#bb1100" />

      {/* ── REAR WING ── */}
      <path
        d="M 88,186 Q 140,176 190,172 Q 195,168 198,164
           L 82,174 Q 80,178 88,186 Z"
        fill="#141420"
        stroke="rgba(255,215,0,0.2)"
        strokeWidth="1"
      />
      {/* Wing top surface highlight */}
      <path
        d="M 88,186 Q 140,178 190,172"
        fill="none" stroke="rgba(255,215,0,0.35)" strokeWidth="1.5"
      />
      {/* Wing supports */}
      <rect x="105" y="174" width="5" height="20" rx="1.5" fill="#1a1a2a" />
      <rect x="168" y="168" width="5" height="14" rx="1.5" fill="#1a1a2a" />

      {/* ── TRUNK ── */}
      <path
        d="M 98,192 Q 115,184 135,178 Q 148,174 165,170 L 168,162
           Q 148,166 130,172 Q 110,178 96,186 Q 88,193 86,202 L 92,198 Z"
        fill="#101018"
        stroke="rgba(255,215,0,0.08)"
        strokeWidth="0.6"
      />

      {/* ── SIDE SKIRT ── */}
      <path
        d="M 132,268 L 714,268 L 714,274 Q 520,276 328,276 Q 220,276 132,274 Z"
        fill="#0c0c16"
      />

      {/* ── EXHAUST TIPS ── */}
      <ellipse cx="74" cy="258" rx="7" ry="4" fill="#0c0c18" stroke="#282838" strokeWidth="1" />
      <ellipse cx="74" cy="258" rx="4" ry="2.5" fill="#050510" />
      <ellipse cx="62" cy="261" rx="6" ry="3.5" fill="#0c0c18" stroke="#282838" strokeWidth="1" />
      <ellipse cx="62" cy="261" rx="3.5" ry="2" fill="#050510" />

      {/* GTR badge */}
      <text x="680" y="250" fontFamily="Orbitron, monospace" fontWeight="900" fontSize="12"
        fill="rgba(255,215,0,0.55)" letterSpacing="3">GT-R</text>

      {/* Nissan badge (circle with lines) */}
      <circle cx="840" cy="200" r="7" fill="none" stroke="rgba(255,215,0,0.3)" strokeWidth="1.2" />
      <line x1="833" y1="200" x2="847" y2="200" stroke="rgba(255,215,0,0.3)" strokeWidth="1.2" />

      {/* ── WHEELS ── */}
      <Wheel cx={820} cy={218} startAngles={spokes} />
      <Wheel cx={222} cy={218} startAngles={spokesR} />
    </svg>
  )
}

// ─── SPEED LINES ─────────────────────────────────────────────────────────────
function SpeedLines({ velocity }) {
  const lines = useRef(
    Array.from({ length: 28 }, (_, i) => ({
      id: i,
      y: 8 + Math.random() * 84,
      length: 60 + Math.random() * 200,
      thickness: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 2,
      baseDuration: 0.6 + Math.random() * 0.8,
    }))
  ).current

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {lines.map(l => (
        <motion.div
          key={l.id}
          style={{
            position: 'absolute',
            top: `${l.y}%`,
            left: 0,
            width: `${l.length}px`,
            height: `${l.thickness}px`,
            background: `linear-gradient(90deg, transparent, rgba(255,215,0,0.5), rgba(255,255,255,0.3), transparent)`,
            animationName: 'speedLine',
            animationDuration: `${l.baseDuration}s`,
            animationDelay: `${l.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            opacity: velocity,
          }}
        />
      ))}
    </div>
  )
}

// ─── ROAD ────────────────────────────────────────────────────────────────────
function Road({ scrollProgress }) {
  const dashSpeedMV = useTransform(scrollProgress, [0, 1], [2.5, 0.12])
  const [dashSpeed, setDashSpeed] = useState('2.5s')
  useMotionValueEvent(dashSpeedMV, 'change', v => setDashSpeed(`${v.toFixed(2)}s`))

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%' }}>
      {/* Asphalt base */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, #0a0a14 0%, #0d0d1a 100%)',
        borderTop: '1px solid rgba(255,215,0,0.08)',
      }} />

      {/* Perspective track lines */}
      <svg
        viewBox="0 0 1200 200"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        preserveAspectRatio="none"
      >
        {/* Left track edge */}
        <line x1="0" y1="0" x2="200" y2="200" stroke="rgba(255,215,0,0.15)" strokeWidth="1.5" />
        {/* Right track edge */}
        <line x1="1200" y1="0" x2="1000" y2="200" stroke="rgba(255,215,0,0.15)" strokeWidth="1.5" />
        {/* Kerb hints */}
        {[0, 40, 80, 120, 160, 200].map((y, i) => (
          <rect key={i} x={0} y={y} width={i * 3.5} height={8}
            fill={i % 2 === 0 ? 'rgba(255,30,30,0.3)' : 'rgba(255,255,255,0.15)'} />
        ))}
        {[0, 40, 80, 120, 160, 200].map((y, i) => (
          <rect key={i} x={1200 - i * 3.5} y={y} width={i * 3.5} height={8}
            fill={i % 2 === 0 ? 'rgba(255,30,30,0.3)' : 'rgba(255,255,255,0.15)'} />
        ))}
      </svg>

      {/* Road centre dashes */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        overflow: 'hidden', display: 'flex', gap: 0 }}>
        <div
          style={{
            display: 'flex', gap: 0, width: 'max-content',
            animationName: 'roadDash',
            animationDuration: dashSpeed,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{ display: 'flex' }}>
              <div style={{ width: 120, height: 3, background: 'rgba(255,255,255,0.25)' }} />
              <div style={{ width: 80, height: 3 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── HUD ─────────────────────────────────────────────────────────────────────
function HUD({ scrollProgress }) {
  const speed = useTransform(scrollProgress, [0, 0.95, 1], [0, 320, 295])
  const rpm = useTransform(scrollProgress, [0, 0.95, 1], [800, 7800, 5500])
  const gear = useTransform(scrollProgress,
    [0, 0.12, 0.28, 0.48, 0.68, 0.88],
    [1, 2, 3, 4, 5, 6]
  )

  const [displaySpeed, setDisplaySpeed] = useState(0)
  const [displayRpm, setDisplayRpm] = useState(800)
  const [displayGear, setDisplayGear] = useState(1)

  useMotionValueEvent(speed, 'change', v => setDisplaySpeed(Math.round(v)))
  useMotionValueEvent(rpm, 'change', v => setDisplayRpm(Math.round(v)))
  useMotionValueEvent(gear, 'change', v => setDisplayGear(Math.floor(v)))

  const rpmPct = ((displayRpm - 800) / (7800 - 800)) * 100

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'absolute', bottom: 32, right: 32,
        background: 'rgba(4,4,14,0.85)',
        border: '1px solid rgba(255,215,0,0.2)',
        borderRadius: 12,
        padding: '16px 20px',
        backdropFilter: 'blur(12px)',
        fontFamily: "'Orbitron', monospace",
        minWidth: 180,
      }}
    >
      {/* Speed */}
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 42, fontWeight: 900, color: '#fff', lineHeight: 1,
          textShadow: '0 0 20px rgba(255,215,0,0.5)' }}>
          {displaySpeed}
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,215,0,0.6)', letterSpacing: '0.15em', marginTop: 2 }}>
          KM/H
        </div>
      </div>

      {/* RPM bar */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5,
          fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>
          <span>RPM</span>
          <span>{displayRpm.toLocaleString()}</span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${rpmPct}%`,
            background: rpmPct > 85
              ? 'linear-gradient(90deg, #ffd700, #ff2020)'
              : rpmPct > 65
                ? 'linear-gradient(90deg, #ffd700, #ff8800)'
                : 'linear-gradient(90deg, #00aaff, #ffd700)',
            borderRadius: 3,
            transition: 'width 0.05s, background 0.3s',
            boxShadow: rpmPct > 80 ? '0 0 8px rgba(255,30,0,0.6)' : 'none',
          }} />
        </div>
      </div>

      {/* Gear */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>GEAR</span>
        <span style={{ fontSize: 26, fontWeight: 900, color: '#ffd700',
          textShadow: '0 0 15px rgba(255,215,0,0.6)' }}>
          {displayGear}
        </span>
      </div>
    </motion.div>
  )
}

// ─── STARTING LIGHTS ─────────────────────────────────────────────────────────
function StartingLights({ onComplete }) {
  const [phase, setPhase] = useState('idle') // idle | counting | go | done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('counting'), 800)
    const t2 = setTimeout(() => setPhase('go'), 3800)
    const t3 = setTimeout(() => { setPhase('done'); onComplete?.() }, 5200)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  if (phase === 'idle' || phase === 'done') return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40, scale: 0.8 }}
      style={{
        position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, zIndex: 20,
      }}
    >
      {/* 5 lights row */}
      <div style={{ display: 'flex', gap: 10 }}>
        {[0, 1, 2, 3, 4].map(i => {
          const lit = phase === 'counting'
          return (
            <motion.div
              key={i}
              initial={{ background: '#111', boxShadow: 'none' }}
              animate={lit ? {
                background: ['#111', '#ff2020', '#ff2020', '#ff2020', '#111'],
                boxShadow: ['none', '0 0 20px #ff2020, 0 0 40px #ff000088', '0 0 20px #ff2020', '0 0 20px #ff2020, 0 0 40px #ff000088', 'none'],
              } : { background: '#111', boxShadow: 'none' }}
              transition={{ duration: 3, delay: i * 0.18, times: [0, 0.1, 0.5, 0.9, 1] }}
              style={{
                width: 28, height: 28, borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.15)',
              }}
            />
          )
        })}
      </div>

      <AnimatePresence>
        {phase === 'go' && (
          <motion.div
            key="go"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.3, 1.2, 1, 0.8] }}
            transition={{ duration: 1.2 }}
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 52,
              fontWeight: 900,
              color: '#00ff66',
              textShadow: '0 0 30px #00ff66, 0 0 60px #00aa44',
              letterSpacing: '0.1em',
            }}
          >
            GO!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── CHECKERED FLAG ──────────────────────────────────────────────────────────
function CheckeredFlag() {
  const cols = 8, rows = 10
  const cells = Array.from({ length: cols * rows }, (_, i) => ({
    col: i % cols, row: Math.floor(i / cols),
    black: (i % cols + Math.floor(i / cols)) % 2 === 0,
  }))

  return (
    <motion.div
      initial={{ y: '-100%', rotate: -3 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'absolute', top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 160, zIndex: 30,
      }}
    >
      {/* Flag pole */}
      <div style={{
        width: 4, height: 80, background: '#888', margin: '0 auto',
        borderRadius: 2,
      }} />
      {/* Flag grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 20px)`,
        gridTemplateRows: `repeat(${rows}, 14px)`,
        border: '1px solid rgba(255,255,255,0.2)',
        animation: 'flagWave 0.4s ease infinite alternate',
      }}>
        {cells.map((c, i) => (
          <div key={i} style={{
            background: c.black ? '#000' : '#fff',
            width: 20, height: 14,
          }} />
        ))}
      </div>
    </motion.div>
  )
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function HeroSection() {
  const [lightsGone, setLightsGone] = useState(false)

  return (
    <section style={{
      position: 'relative', height: '100vh', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      background: '#04040e',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,215,0,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,215,0,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Radial glow spotlights */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: `
          radial-gradient(ellipse at 20% 60%, rgba(255,215,0,0.1) 0%, transparent 45%),
          radial-gradient(ellipse at 80% 30%, rgba(255,30,30,0.08) 0%, transparent 40%)
        `,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', padding: '0 40px' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 13, letterSpacing: '0.25em',
            color: 'rgba(255,215,0,0.7)',
            textTransform: 'uppercase', marginBottom: 20,
          }}
        >
          ◆ &nbsp; Nissan GT-R R35 &nbsp; ◆ &nbsp; VR38DETT Twin-Turbo
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 'clamp(3rem, 9vw, 7rem)',
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            marginBottom: 30,
          }}
        >
          <span style={{ display: 'block', color: '#fff' }}>BORN</span>
          <span style={{ display: 'block', color: '#ffd700', textShadow: '0 0 60px rgba(255,215,0,0.4)' }}>TO</span>
          <span style={{ display: 'block', color: '#ff2828', textShadow: '0 0 60px rgba(255,40,40,0.4)' }}>RACE.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ fontSize: 18, color: 'rgba(255,255,255,0.45)', maxWidth: 480, lineHeight: 1.7, marginBottom: 50 }}
        >
          570 horsepower. 0–100 in 2.7 seconds. Scroll to race.
        </motion.p>

        {/* Specs chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
        >
          {[
            { label: '570', unit: 'HP' },
            { label: '2.7s', unit: '0–100' },
            { label: '315', unit: 'KM/H TOP' },
            { label: 'AWD', unit: 'ATTESA ET-S' },
          ].map(({ label, unit }) => (
            <div key={unit} style={{
              background: 'rgba(255,215,0,0.06)',
              border: '1px solid rgba(255,215,0,0.15)',
              borderRadius: 8,
              padding: '10px 18px',
              fontFamily: "'Orbitron', monospace",
            }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#fff' }}>{label}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,215,0,0.6)', letterSpacing: '0.1em' }}>{unit}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Starting lights sequence */}
      <StartingLights onComplete={() => setLightsGone(true)} />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          fontFamily: "'Orbitron', monospace",
          fontSize: 10, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)',
        }}
      >
        <span>SCROLL TO RACE</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{ fontSize: 20, color: 'rgba(255,215,0,0.5)' }}
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  )
}

// ─── RACE SECTION ─────────────────────────────────────────────────────────────
function RaceSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const rawX = useTransform(scrollYProgress, [0, 1], [-180, window.innerWidth - 220])
  const carX = useSpring(rawX, { stiffness: 55, damping: 22, mass: 1 })

  const wheelAngleMV = useTransform(scrollYProgress, [0, 1], [0, 3600])
  const [wheelAngle, setWheelAngle] = useState(0)
  useMotionValueEvent(wheelAngleMV, 'change', v => setWheelAngle(v))

  const scrollVel = useVelocity(scrollYProgress)
  const speedFactor = useSpring(scrollVel, { stiffness: 300, damping: 60 })
  const [velValue, setVelValue] = useState(0)
  useMotionValueEvent(speedFactor, 'change', v => setVelValue(Math.abs(v) * 30))

  const carTilt = useTransform(scrollVel, [-3, 0, 3], [3, 0, -3])
  const carTiltSpring = useSpring(carTilt, { stiffness: 200, damping: 30 })

  const exhaustOpacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 0.9, 0.9, 0])

  return (
    <div ref={ref} style={{ position: 'relative', height: '400vh' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
        background: '#030308',
      }}>
        {/* Background grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,215,0,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,215,0,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />

        {/* Tunnel vignette */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Speed lines */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
          <SpeedLines velocity={Math.min(velValue * 0.015, 0.85)} />
        </div>

        {/* Road */}
        <Road scrollProgress={scrollYProgress} />

        {/* Exhaust flames */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '30%',
            left: 0,
            x: carX,
            opacity: exhaustOpacity,
            zIndex: 5,
          }}
        >
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{
                scaleX: [1, 2.5, 0.5, 2, 1],
                opacity: [0.8, 0.4, 0.9, 0.3, 0.7],
                x: [0, -12, -6, -18, 0],
              }}
              transition={{ duration: 0.12, repeat: Infinity, delay: i * 0.04 }}
              style={{
                position: 'absolute',
                left: -40 - i * 12,
                top: 16 + i * 8,
                width: 35 - i * 6,
                height: 6 - i * 1.5,
                background: `linear-gradient(90deg, transparent, ${i === 0 ? '#ff6600' : i === 1 ? '#ffaa00' : '#ffcc00'})`,
                borderRadius: 3,
                filter: 'blur(2px)',
              }}
            />
          ))}
        </motion.div>

        {/* The Car */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '28%',
            left: 0,
            x: carX,
            rotateZ: carTiltSpring,
            zIndex: 10,
            width: 420,
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.8))',
          }}
        >
          {/* Headlight glow */}
          <div style={{
            position: 'absolute',
            right: -30, top: '20%',
            width: 120, height: 60,
            background: 'radial-gradient(ellipse, rgba(180,220,255,0.3) 0%, transparent 70%)',
            filter: 'blur(8px)',
            pointerEvents: 'none',
          }} />

          <GTRR35 wheelAngle={wheelAngle} />

          {/* Ground glow under car */}
          <div style={{
            position: 'absolute',
            bottom: -10, left: '10%', right: '10%',
            height: 20,
            background: 'radial-gradient(ellipse, rgba(255,215,0,0.15) 0%, transparent 70%)',
            filter: 'blur(6px)',
          }} />
        </motion.div>

        {/* "SCROLL TO RACE" hint — fades out after scrolling */}
        <motion.div
          style={{
            position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)',
            opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]),
            fontFamily: "'Orbitron', monospace",
            fontSize: 11, letterSpacing: '0.25em',
            color: 'rgba(255,215,0,0.5)',
            zIndex: 20,
          }}
        >
          ↓ &nbsp; KEEP SCROLLING &nbsp; ↓
        </motion.div>

        {/* Race track markers */}
        <motion.div
          style={{
            position: 'absolute',
            top: '10%', left: 0, right: 0,
            opacity: useTransform(scrollYProgress, [0.1, 0.2], [0, 0.5]),
            zIndex: 4,
            display: 'flex', justifyContent: 'space-between', padding: '0 24px',
          }}
        >
          {['LAP 1/1', 'SECTOR 1', 'FULL THROTTLE'].map(txt => (
            <div key={txt} style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 10, color: 'rgba(255,215,0,0.5)',
              letterSpacing: '0.15em',
            }}>{txt}</div>
          ))}
        </motion.div>

        {/* HUD */}
        <HUD scrollProgress={scrollYProgress} />
      </div>
    </div>
  )
}

// ─── FINISH SECTION ──────────────────────────────────────────────────────────
function FinishSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] })

  const isVisible = useRef(false)
  const [entered, setEntered] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (v > 0.5 && !isVisible.current) {
      isVisible.current = true
      setEntered(true)
    }
  })

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200
  const carX = useTransform(scrollYProgress, [0, 0.6, 1], [vw + 50, vw * 0.25, vw * 0.22])
  const carXSpring = useSpring(carX, { stiffness: 35, damping: 18 })

  return (
    <section
      ref={ref}
      style={{
        position: 'relative', minHeight: '100vh', overflow: 'hidden',
        background: '#04040e',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
      }}
    >
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,215,0,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,215,0,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Finish line */}
      <AnimatePresence>
        {entered && (
          <motion.div
            key="finishline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'absolute',
              top: '30%', left: '50%', transform: 'translateX(-50%)',
              width: 40, bottom: '22%',
              background: 'repeating-linear-gradient(#fff 0px, #fff 20px, #000 20px, #000 40px)',
              zIndex: 5,
            }}
          />
        )}
      </AnimatePresence>


      {/* Car driving in from right and stopping */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '20%',
          left: 0,
          x: carXSpring,
          width: 380,
          zIndex: 10,
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.9))',
        }}
      >
        <GTRR35 wheelAngle={0} />
      </motion.div>

      {/* Main finish content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={entered ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{ position: 'relative', zIndex: 20, textAlign: 'center', padding: '0 40px' }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={entered ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 13, letterSpacing: '0.3em',
            color: 'rgba(255,215,0,0.7)', marginBottom: 16,
          }}
        >
          ◆ &nbsp; RACE COMPLETE &nbsp; ◆
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 900, textTransform: 'uppercase',
            color: '#fff', lineHeight: 1.1, marginBottom: 14,
          }}
        >
          FINISH<br />
          <span style={{ color: '#ffd700', textShadow: '0 0 40px rgba(255,215,0,0.5)' }}>LINE.</span>
        </motion.h2>

        {/* Race stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48, marginTop: 32 }}
        >
          {[
            { val: '1:18.42', label: 'LAP TIME' },
            { val: '315', label: 'TOP SPEED (KM/H)' },
            { val: '2.7s', label: '0–100 KM/H' },
            { val: '570', label: 'HP OUTPUT' },
          ].map(({ val, label }) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.05, borderColor: 'rgba(255,215,0,0.5)' }}
              style={{
                background: 'rgba(255,215,0,0.05)',
                border: '1px solid rgba(255,215,0,0.15)',
                borderRadius: 10,
                padding: '18px 24px',
                minWidth: 120,
                fontFamily: "'Orbitron', monospace",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: '#ffd700',
                textShadow: '0 0 20px rgba(255,215,0,0.4)' }}>{val}</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)',
                letterSpacing: '0.1em', marginTop: 6 }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>

      {/* Bottom copyright */}
      <div style={{
        position: 'absolute', bottom: 24, left: 0, right: 0, textAlign: 'center',
        fontSize: 11, color: 'rgba(255,255,255,0.15)',
        fontFamily: "'Orbitron', monospace", letterSpacing: '0.15em',
      }}>
        NISSAN GT-R R35 &nbsp;|&nbsp; VR38DETT &nbsp;|&nbsp; TWIN TURBO AWD
      </div>
    </section>
  )
}

// ─── PERFORMANCE UPGRADES SECTION ────────────────────────────────────────────
const STAGES = [
  {
    stage: 'Stage 1',
    label: 'Street Beast',
    hp: '480',
    price: '$8,500',
    color: '#ffd700',
    glow: 'rgba(255,215,0,0.18)',
    border: 'rgba(255,215,0,0.35)',
    tag: null,
    parts: [
      { icon: '🌬️', name: 'Cold Air Intake System' },
      { icon: '💨', name: 'Cat-Back Exhaust Upgrade' },
      { icon: '⚙️', name: 'ECU Performance Tune' },
      { icon: '🛞', name: 'High-Flow Fuel Injectors' },
      { icon: '📡', name: 'Boost Controller Install' },
    ],
  },
  {
    stage: 'Stage 2',
    label: 'Track Destroyer',
    hp: '650',
    price: '$18,500',
    color: '#ff2828',
    glow: 'rgba(255,40,40,0.18)',
    border: 'rgba(255,40,40,0.45)',
    tag: 'MOST POPULAR',
    parts: [
      { icon: '⚡', name: 'Upgraded Turbocharger Kit' },
      { icon: '🔥', name: 'Front-Mount Intercooler' },
      { icon: '🔩', name: 'Performance Camshafts' },
      { icon: '⚙️', name: 'Stage 1 Package Included' },
      { icon: '🛞', name: 'Brembo Big Brake Kit' },
      { icon: '🔗', name: 'Upgraded Driveshaft & Diff' },
    ],
  },
  {
    stage: 'Stage 3',
    label: 'Full Race Build',
    hp: '800+',
    price: '$35,000+',
    color: '#1a6fff',
    glow: 'rgba(26,111,255,0.18)',
    border: 'rgba(26,111,255,0.4)',
    tag: 'ULTIMATE',
    parts: [
      { icon: '🏎️', name: 'Full Engine Rebuild' },
      { icon: '🔩', name: 'Forged Pistons & Rods' },
      { icon: '💉', name: '1200cc Race Injectors' },
      { icon: '⚡', name: 'Stage 2 Package Included' },
      { icon: '🌀', name: 'External Wastegate System' },
      { icon: '🏁', name: 'FIA Roll Cage & Harness' },
    ],
  },
]

const INDIVIDUAL_PARTS = [
  { icon: '🌬️', name: 'Cold Air Intake', price: '$189', category: 'Engine' },
  { icon: '💨', name: 'Exhaust System', price: '$449', category: 'Exhaust' },
  { icon: '⚡', name: 'Turbo Kit Stage 2', price: '$1,299', category: 'Forced Induction' },
  { icon: '🛞', name: 'Big Brake Kit', price: '$899', category: 'Braking' },
  { icon: '💺', name: 'Racing Seats (Pair)', price: '$649', category: 'Interior' },
  { icon: '🎡', name: 'Carbon Steering Wheel', price: '$289', category: 'Interior' },
  { icon: '🔧', name: 'Lowering Springs', price: '$219', category: 'Suspension' },
  { icon: '🔩', name: 'Performance Camshafts', price: '$599', category: 'Engine' },
]

function UpgradeCard({ stage, index, inView }) {
  const delay = 0.15 + index * 0.18

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, boxShadow: `0 24px 60px ${stage.glow}, 0 0 0 1px ${stage.border}` }}
      style={{
        flex: '1 1 280px',
        maxWidth: 380,
        background: '#0c0c18',
        border: `1px solid ${stage.border}`,
        borderRadius: 16,
        padding: '32px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'box-shadow 0.3s, transform 0.3s',
      }}
    >
      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 200, height: 200,
        background: `radial-gradient(circle at top right, ${stage.glow}, transparent 65%)`,
        pointerEvents: 'none',
      }} />

      {/* Tag */}
      {stage.tag && (
        <div style={{
          position: 'absolute', top: 16, right: 16,
          background: stage.color,
          color: stage.color === '#ffd700' ? '#000' : '#fff',
          padding: '4px 10px',
          borderRadius: 100,
          fontSize: 9,
          fontWeight: 800,
          letterSpacing: '0.12em',
          fontFamily: "'Orbitron', monospace",
        }}>
          {stage.tag}
        </div>
      )}

      {/* Stage label */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 10, fontWeight: 700,
        letterSpacing: '0.2em',
        color: stage.color,
        marginBottom: 8,
        textTransform: 'uppercase',
      }}>
        {stage.stage}
      </div>

      {/* Name */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 22, fontWeight: 900,
        color: '#fff',
        letterSpacing: '-0.01em',
        marginBottom: 20,
        lineHeight: 1.2,
      }}>
        {stage.label}
      </div>

      {/* HP */}
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 6,
        marginBottom: 24,
        paddingBottom: 20,
        borderBottom: `1px solid rgba(255,255,255,0.07)`,
      }}>
        <span style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 52, fontWeight: 900, lineHeight: 1,
          color: stage.color,
          textShadow: `0 0 30px ${stage.glow}`,
        }}>
          {stage.hp}
        </span>
        <span style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 12, color: 'rgba(255,255,255,0.35)',
          letterSpacing: '0.1em',
        }}>
          HP
        </span>
      </div>

      {/* Parts list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28, flex: 1 }}>
        {stage.parts.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: delay + 0.1 + i * 0.06 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              fontSize: 13, color: 'rgba(255,255,255,0.7)',
            }}
          >
            <span style={{
              width: 22, height: 22, borderRadius: 6,
              background: `${stage.glow}`,
              border: `1px solid ${stage.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, flexShrink: 0,
            }}>
              {p.icon}
            </span>
            {p.name}
          </motion.div>
        ))}
      </div>

      {/* Price */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 26, fontWeight: 900,
        color: '#fff', marginBottom: 16,
      }}>
        {stage.price}
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.03, filter: 'brightness(1.1)' }}
        whileTap={{ scale: 0.97 }}
        style={{
          background: stage.color,
          color: stage.color === '#ffd700' ? '#000' : '#fff',
          border: 'none',
          padding: '14px',
          width: '100%',
          borderRadius: 8,
          fontFamily: "'Orbitron', monospace",
          fontWeight: 800, fontSize: 12,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Build My {stage.stage}
      </motion.button>
    </motion.div>
  )
}

function PerformanceUpgradesSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.2'] })
  const [inView, setInView] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (v > 0.3) setInView(true)
  })

  // Horizontal scroll progress for the parts strip
  const partsX = useTransform(scrollYProgress, [0.3, 1], [0, -600])
  const partsXSpring = useSpring(partsX, { stiffness: 50, damping: 20 })

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        background: '#030310',
        paddingBottom: 100,
        overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,215,0,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,215,0,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Top separator line */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,215,0,0.3), rgba(255,40,40,0.3), transparent)',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '90px 24px 0' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 64 }}
        >
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 11, letterSpacing: '0.3em',
            color: 'rgba(255,215,0,0.6)',
            marginBottom: 14, textTransform: 'uppercase',
          }}>
            ◆ &nbsp; Phantom Tuning Division
          </div>
          <h2 style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 'clamp(2rem, 5vw, 3.8rem)',
            fontWeight: 900, lineHeight: 1,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            PERFORMANCE<br />
            <span style={{ color: '#ffd700', textShadow: '0 0 40px rgba(255,215,0,0.35)' }}>
              UPGRADES
            </span>
          </h2>
          <p style={{
            fontSize: 15, color: 'rgba(255,255,255,0.35)',
            maxWidth: 480, lineHeight: 1.7,
          }}>
            Factory numbers are a suggestion. Choose your stage and let our engineers extract every last horsepower from the VR38DETT.
          </p>
        </motion.div>

        {/* Stage cards */}
        <div style={{
          display: 'flex', gap: 20,
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: 80,
        }}>
          {STAGES.map((stage, i) => (
            <UpgradeCard key={stage.stage} stage={stage} index={i} inView={inView} />
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
            marginBottom: 64,
            transformOrigin: 'left',
          }}
        />

        {/* Individual Parts Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 28, flexWrap: 'wrap', gap: 12,
          }}
        >
          <div>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 10, letterSpacing: '0.25em',
              color: 'rgba(255,215,0,0.5)', marginBottom: 8,
            }}>
              ◆ À LA CARTE
            </div>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 22, fontWeight: 900,
              letterSpacing: '-0.01em',
            }}>
              INDIVIDUAL PARTS
            </div>
          </div>
          <motion.button
            whileHover={{ borderColor: 'rgba(255,215,0,0.5)', color: '#ffd700' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.5)',
              padding: '10px 20px',
              borderRadius: 8,
              fontFamily: "'Orbitron', monospace",
              fontSize: 11, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            View All Parts →
          </motion.button>
        </motion.div>

        {/* Parts grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 14,
        }}>
          {INDIVIDUAL_PARTS.map((part, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.1 + i * 0.07 }}
              whileHover={{
                y: -4,
                borderColor: 'rgba(255,215,0,0.3)',
                background: '#111120',
              }}
              style={{
                background: '#0c0c18',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 12,
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(255,215,0,0.06)',
                border: '1px solid rgba(255,215,0,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
              }}>
                {part.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 9, fontFamily: "'Orbitron', monospace",
                  color: 'rgba(255,215,0,0.45)',
                  letterSpacing: '0.1em', marginBottom: 4,
                }}>
                  {part.category}
                </div>
                <div style={{
                  fontSize: 13, fontWeight: 600,
                  color: '#ddd', lineHeight: 1.3,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {part.name}
                </div>
              </div>
              <div style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: 14, fontWeight: 900,
                color: '#ffd700',
                flexShrink: 0,
              }}>
                {part.price}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.8 }}
          style={{
            marginTop: 64,
            background: 'linear-gradient(135deg, rgba(255,215,0,0.06) 0%, rgba(255,40,40,0.04) 50%, rgba(26,111,255,0.06) 100%)',
            border: '1px solid rgba(255,215,0,0.15)',
            borderRadius: 16,
            padding: '40px 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 20, fontWeight: 900,
              marginBottom: 8, letterSpacing: '-0.01em',
            }}>
              Not sure where to start?
            </div>
            <p style={{
              fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6,
            }}>
              Our engineers will build a custom package around your goals, budget, and track requirements.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(255,215,0,0.4)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: '#ffd700', color: '#000',
                border: 'none', padding: '14px 28px',
                fontFamily: "'Orbitron', monospace",
                fontWeight: 900, fontSize: 12,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                borderRadius: 8, cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              Free Consultation
            </motion.button>
            <motion.button
              whileHover={{ borderColor: 'rgba(255,215,0,0.4)', color: '#ffd700' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'transparent', color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '14px 28px',
                fontFamily: "'Orbitron', monospace",
                fontWeight: 700, fontSize: 12,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                borderRadius: 8, cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              Call Us
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <main>
      <HeroSection />
      <RaceSection />
      <FinishSection />
      <PerformanceUpgradesSection />
    </main>
  )
}
