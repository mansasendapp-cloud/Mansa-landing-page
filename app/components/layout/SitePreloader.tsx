import { useState, useEffect, useRef } from "react";

const BLUE = "#1c75bc";
const DARK = "#03060d";
const BUBBLE_COUNT = 22;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function generateBubbles() {
  return Array.from({ length: BUBBLE_COUNT }, (_, i) => ({
    id: i,
    x: randomBetween(2, 96),          // % across screen
    y: randomBetween(5, 90),          // % down screen — already scattered
    size: randomBetween(22, 80),      // px
    delay: randomBetween(0, 4.0),      // s — stagger start so they're out of phase
    duration: randomBetween(2.2, 4.2), // s per bounce cycle
    lifecycle: randomBetween(2.5, 5.5),// s appear → stay → disappear
    amplitude: randomBetween(12, 36), // px how far it travels up/down
    direction: Math.random() > 0.5 ? 1 : -1, // start going up or down
    shimmerDelay: randomBetween(0, 2),
  }));
}

export default function SitePreloader() {
  const [mounted, setMounted]   = useState(false);
  const [showText, setShowText] = useState(false);
  const [fading, setFading]     = useState(false);
  const [done, setDone]         = useState(false);

  const bubbles = useRef(generateBubbles());

  useEffect(() => {
    const t0 = setTimeout(() => setMounted(true),  50);
    const t1 = setTimeout(() => setShowText(true), 750);
    const t2 = setTimeout(() => setFading(true),   1750);
    const t3 = setTimeout(() => setDone(true),     2300);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (done) return null;

  return (
    <div
      style={{
        position:       "fixed",
        inset:          0,
        zIndex:         9999,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        background:     "#ffffff",
        overflow:       "hidden",
        opacity:        fading ? 0 : 1,
        transition:     fading ? "opacity 0.55s ease-in-out" : "none",
        pointerEvents:  fading ? "none" : "all",
      }}
    >
      <style>{`
        @keyframes bobbleUp {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(calc(-1 * var(--amp))); }
        }
        @keyframes bobbleDown {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(var(--amp)); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-6px) scale(1.03); }
        }
        @keyframes bubblePulse {
          0%   { opacity: 0; transform: scale(0.5); }
          20%  { opacity: 1; transform: scale(1);   }
          80%  { opacity: 1; transform: scale(1);   }
          100% { opacity: 0; transform: scale(0.5); }
        }
      `}</style>

      {/* ── Bubble field ── */}
      {bubbles.current.map(b => (
        <div
          key={b.id}
          style={{
            position:      "absolute",
            left:          `${b.x}%`,
            top:           `${b.y}%`,
            width:         `${b.size}px`,
            height:        `${b.size}px`,
            borderRadius:  "50%",
            // shimmer blue gradient background
            background:    `linear-gradient(
              120deg,
              rgba(28,117,188,0.45) 0%,
              rgba(100,180,255,0.85) 40%,
              rgba(28,117,188,0.35) 60%,
              rgba(160,210,255,0.75) 80%,
              rgba(28,117,188,0.45) 100%
            )`,
            backgroundSize: "200% 100%",
            boxShadow:     `inset 0 0 ${b.size * 0.4}px rgba(100,180,255,0.7), 0 4px ${b.size * 0.4}px rgba(28,117,188,0.3)`,
            border:        "1.5px solid rgba(28,117,188,0.5)",
            // bounce animation
            "--amp":       `${b.amplitude}px`,
            animation: [
              `${b.direction === 1 ? "bobbleUp" : "bobbleDown"} ${b.duration}s ${b.delay}s ease-in-out infinite`,
              `shimmer 2.8s ${b.shimmerDelay}s linear infinite`,
              `bubblePulse ${b.lifecycle}s ${b.delay}s ease-in-out infinite`,
            ].join(", "),
            pointerEvents: "none",
          }}
        />
      ))}

      {/* ── Frosted glass layer — sits over bubbles, under logo ── */}
      <div style={{
        position:             "absolute",
        inset:                0,
        backdropFilter:       "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        background:           "rgba(255,255,255,0.35)",
        zIndex:               1,
        pointerEvents:        "none",
      }} />

      {/* ── Logo lockup ── */}
      <div style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 2 }}>

        <div
          style={{
            transform:  mounted ? "translateY(0px)" : "translateY(-80px)",
            opacity:    mounted ? 1 : 0,
            transition: mounted
              ? "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease-out"
              : "none",
            flexShrink: 0,
            animation:  mounted ? "logoFloat 2.8s 0.7s ease-in-out infinite" : "none",
          }}
        >
          <img
            src="/images/app-icon.png"
            alt="MansaSend"
            width={150}
            height={150}
            style={{ display: "block" }}
          />
        </div>

        <div
          style={{
            maxWidth:   showText ? "180px" : "0px",
            opacity:    showText ? 1 : 0,
            overflow:   "hidden",
            whiteSpace: "nowrap",
            transition: "max-width 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease-out",
            marginLeft: "-18px", // UPDATED: Changed from -8px to -18px to pull text closer to the mock
          }}
        >
          <span style={{
            display:    "inline-block",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize:   "22px",
            lineHeight: 1,
            marginLeft: "-2px", // ADDED: A tiny extra push to close any remaining gap
          }}>
            <span style={{ color: BLUE, fontWeight: 800 }}>Mansa</span>
            <span style={{ color: DARK, fontWeight: 500 }}>Send</span>
          </span>
        </div>

      </div>
    </div>
  );
}