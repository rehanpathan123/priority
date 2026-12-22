import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';

const confettiHearts = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const radius = 110 + (i % 4) * 45;
  return {
    id: i,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius - 30,
    rotate: (i % 2 === 0 ? 1 : -1) * (90 + (i % 5) * 35),
    scale: 0.75 + (i % 3) * 0.28,
    delay: (i % 5) * 0.04
  };
});

const MINI_CHAIN_LINKS = 12;

function MiniChainArm({ className, unlocking, delay = 0 }) {
  return (
    <div className={`mini-chain-anchor ${className}`} aria-hidden="true">
      <motion.div
        className="mini-chain-inner"
        initial={{ x: 0, opacity: 1 }}
        animate={unlocking ? { x: 220, y: 18, rotate: 9, opacity: 0 } : { x: 0, opacity: 1 }}
        transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {Array.from({ length: MINI_CHAIN_LINKS }).map((_, idx) => (
          <span
            key={idx}
            className={`chain-link mini-link ${idx % 2 === 0 ? 'chain-link-flat' : 'chain-link-edge'}`}
          />
        ))}
      </motion.div>
    </div>
  );
}

// 👉 Jab is card ko unlock karne ka time ho, isko false kar dena
const CARD_PERMANENTLY_LOCKED = true;

const lockedMessages = [
  'Arre abhi nahi… ye wala lock sirf sahi waqt pe khulega. 🔒💗',
  'Itni jaldi bhi kya hai? Chaabi abhi mere paas safe hai. 😌',
  'Locked by Rehan — abhi bas wait karo, surprise worth it hoga. ❤️'
];

function MiniCardLock({ isShaking, onTapLocked }) {
  return (
    <div className={`scratch-chain-overlay ${isShaking ? 'is-shaking' : ''}`}>
      <MiniChainArm className="mini-chain-tl" unlocking={false} />
      <MiniChainArm className="mini-chain-tr" unlocking={false} />
      <MiniChainArm className="mini-chain-bl" unlocking={false} />
      <MiniChainArm className="mini-chain-br" unlocking={false} />

      <motion.button
        type="button"
        className={`mini-padlock-btn ${isShaking ? 'is-shaking' : ''}`}
        onClick={onTapLocked}
        aria-label="Locked surprise card"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          className="heart-padlock-svg"
          viewBox="0 0 120 126"
          width="76"
          height="80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="miniShackle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8e8ee" />
              <stop offset="30%" stopColor="#c4a6b5" />
              <stop offset="60%" stopColor="#6f5868" />
              <stop offset="100%" stopColor="#e8c8d5" />
            </linearGradient>
            <linearGradient id="miniHeartBody" x1="18%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#ff76a9" />
              <stop offset="38%" stopColor="#cc3372" />
              <stop offset="76%" stopColor="#7e1a4a" />
              <stop offset="100%" stopColor="#490f2d" />
            </linearGradient>
          </defs>

          <path
            d="M39 58 V37 C39 18 81 18 81 37 V58"
            fill="none"
            stroke="url(#miniShackle)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M42 52 V37 C42 22 78 22 78 37"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          <path
            d="M60 114 C60 114 14 86 14 57 C14 40 28 31 41 36 C50 39 56 47 60 53 C64 47 70 39 79 36 C92 31 106 40 106 57 C106 86 60 114 60 114 Z"
            fill="url(#miniHeartBody)"
            stroke="#ffdbe8"
            strokeWidth="2.6"
          />
          <circle
            cx="60"
            cy="68"
            r="7.5"
            fill="#1b0714"
            stroke="rgba(255,198,219,0.5)"
            strokeWidth="1.6"
          />
          <path
            d="M56.2 72 L53.5 89 H66.5 L63.8 72 Z"
            fill="#1b0714"
            stroke="rgba(255,198,219,0.5)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>

        <span className="mini-padlock-label">Locked</span>
      </motion.button>
    </div>
  );
}

export function ScratchCardSection() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const moveCountRef = useRef(0);
  const shakeTimerRef = useRef(null);
  const [isShaking, setIsShaking] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const paintCover = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const w = rect.width;
    const h = rect.height;

    // Shimmering rose-gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c97897');
    grad.addColorStop(0.28, '#f0b6c9');
    grad.addColorStop(0.52, '#b96489');
    grad.addColorStop(0.76, '#f6c8d8');
    grad.addColorStop(1, '#9c527a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal foil sheen stripes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 14;
    for (let x = -h; x < w + h; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.7, h);
      ctx.stroke();
    }

    // Soft speckle shimmer
    for (let i = 0; i < 65; i += 1) {
      const sx = ((i * 97) % 100) / 100 * w;
      const sy = ((i * 53) % 100) / 100 * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.38)' : 'rgba(90,25,58,0.22)';
      ctx.beginPath();
      ctx.arc(sx, sy, i % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Prompt text etched on foil
    ctx.fillStyle = 'rgba(42, 12, 30, 0.85)';
    ctx.textAlign = 'center';
    ctx.font = '700 11px "DM Sans", sans-serif';
    ctx.fillText('SCRATCH HERE WITH YOUR FINGER', w / 2, h / 2 - 14);
    ctx.font = 'italic 600 24px "Playfair Display", serif';
    ctx.fillStyle = 'rgba(38, 10, 27, 0.9)';
    ctx.fillText('Ek chhota sa surprise ✨', w / 2, h / 2 + 18);
  }, []);

  useEffect(() => {
    paintCover();
    const onResize = () => {
      if (!revealed) paintCover();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [paintCover, revealed]);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const image = ctx.getImageData(0, 0, width, height).data;
    const step = 32; // sample every 32nd pixel for smooth performance
    let transparent = 0;
    let total = 0;
    for (let i = 3; i < image.length; i += 4 * step) {
      total += 1;
      if (image[i] < 128) transparent += 1;
    }
    const ratio = total ? transparent / total : 0;
    setProgress(ratio);

    if (ratio >= 0.45) {
      setRevealed(true);
      setBurstKey((k) => k + 1);
      if (!sessionStorage.getItem('scratch_card_notified')) {
        sessionStorage.setItem('scratch_card_notified', 'true');
        fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: '🎟️ Surprise Alert: She scratched her Priority Pass!',
            _captcha: 'false',
            _template: 'table',
            'Status': 'She scratched the rose-gold card and unlocked her Lifetime Priority Pass! ✨',
            'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          })
        }).catch(() => {});
      }
    }
  }, [revealed]);

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
    moveCountRef.current += 1;
    if (moveCountRef.current % 14 === 0) {
      checkProgress();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    moveCountRef.current = 0;
    checkProgress();
  };

  const handleReset = () => {
    setRevealed(false);
    setProgress(0);
    requestAnimationFrame(() => paintCover());
  };

  const handleTapLocked = () => {
    setTapCount((c) => c + 1);
    setIsShaking(false);
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = setTimeout(() => setIsShaking(false), 450);
    });
  };

  return (
    <section className="scratch-section section-pad">
      <div className="section-heading">
        <p className="eyebrow">
          <Sparkles size={14} /> WAIT… ONE UNEXPECTED THING
        </p>
        <h2>
          Rub the card to <em>claim it.</em>
        </h2>
        <p>Ungli ya mouse se upar wali layer scratch karke dekho andar kya chhupa hai.</p>
      </div>

      <div className="scratch-stage">
        <AnimatePresence>
          {revealed && (
            <div key={burstKey} className="confetti-layer" aria-hidden="true">
              {confettiHearts.map((c) => (
                <motion.span
                  key={c.id}
                  className="confetti-heart"
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                  animate={{
                    opacity: [1, 1, 0],
                    x: c.x,
                    y: c.y,
                    scale: c.scale,
                    rotate: c.rotate
                  }}
                  transition={{ duration: 1.35, delay: c.delay, ease: 'easeOut' }}
                >
                  <Heart size={16} fill="currentColor" />
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        <div ref={containerRef} className="scratch-card">
          <div className="scratch-prize">
            <span className="prize-badge">LIMITED EDITION · ONLY 1 IN THE WORLD</span>
            <h3>
              Lifetime <em>Priority</em> Pass
            </h3>
            <div className="prize-perks">
              <span>✨ Unlimited Nakhre Handling</span>
              <span>🌙 3 AM Calls, Anytime</span>
              <span>💗 Zero Judging, Always Safe</span>
              <span>♾️ Forever Dibs On My Heart</span>
            </div>
            <p className="prize-note">
              Screenshot le kar save kar lo — non-refundable, valid forever. — Rehan ❤️
            </p>
          </div>

          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${revealed ? 'is-revealed' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Scratch off rose gold layer to reveal your surprise pass"
          />

          {CARD_PERMANENTLY_LOCKED && (
            <MiniCardLock
              isShaking={isShaking}
              onTapLocked={handleTapLocked}
            />
          )}
        </div>

        <div className="scratch-meta">
          {CARD_PERMANENTLY_LOCKED ? (
            <span className="scratch-locked-msg">
              {tapCount > 0
                ? lockedMessages[(tapCount - 1) % lockedMessages.length]
                : 'Ye wala surprise abhi chains mein locked hai 🔒'}
            </span>
          ) : !revealed ? (
            <span>
              {progress > 0.04
                ? `Thoda sa aur… ${Math.min(100, Math.round((progress / 0.45) * 100))}% revealed`
                : 'Try scratching across the center ✨'}
            </span>
          ) : (
            <button type="button" className="scratch-reset" onClick={handleReset}>
              <RotateCcw size={13} /> Scratch again
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
