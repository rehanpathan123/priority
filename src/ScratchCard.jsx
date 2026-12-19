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

export function ScratchCardSection() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const moveCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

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
        </div>

        <div className="scratch-meta">
          {!revealed ? (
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
