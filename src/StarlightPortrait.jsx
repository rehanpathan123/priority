import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2, Shuffle } from 'lucide-react';
import smileImg from './assets/her-story-portrait.jpg';
import goldenTopImg from './assets/her-golden-top.jpg';
import goldenBottomImg from './assets/her-golden-bottom.jpg';

const memories = [
  {
    id: 'smile',
    label: 'Her Smile',
    src: smileImg,
    caption: 'Ye hasi hai… jiske aage meri saari thakan haar jaati hai — aur 2 second baad mujhe yaad aata hai ki abhi agle nakhre bhi aane wale hain. 😂❤️'
  },
  {
    id: 'golden',
    label: 'Sunrise Glow',
    src: goldenTopImg,
    caption: 'Subah ka sunrise bhi thoda jealous ho gaya hoga… soch raha hoga “main toh roshni dene aaya tha, ye zyada chamak kyun rahi hai?” ☀️'
  },
  {
    id: 'soft',
    label: 'That Soft Look',
    src: goldenBottomImg,
    caption: 'Jab tu neeche dekh kar itni cute lagti hai na — lagta hai ya toh sharma rahi hai, ya phir koi mast meme dekh kar khud hi has rahi hai. 😂'
  }
];

function sampleImageParticles(img, canvasW, canvasH) {
  const sampleCols = 86;
  const aspect = img.naturalHeight / img.naturalWidth;
  const sampleRows = Math.round(sampleCols * aspect);

  const off = document.createElement('canvas');
  off.width = sampleCols;
  off.height = sampleRows;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.drawImage(img, 0, 0, sampleCols, sampleRows);
  const { data } = octx.getImageData(0, 0, sampleCols, sampleRows);

  // Fit portrait cleanly inside canvas (cover-like with slight margin)
  const scale = Math.min(canvasW / sampleCols, canvasH / sampleRows);
  const drawW = sampleCols * scale;
  const drawH = sampleRows * scale;
  const offsetX = (canvasW - drawW) / 2;
  const offsetY = (canvasH - drawH) / 2;

  const points = [];
  for (let row = 0; row < sampleRows; row += 1) {
    for (let col = 0; col < sampleCols; col += 1) {
      const idx = (row * sampleCols + col) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Gently warm & brighten dark shadow points so face/hair remain crisp against night sky
      const boostR = Math.min(255, Math.round(r * 1.06 + 18));
      const boostG = Math.min(255, Math.round(g * 0.96 + 8));
      const boostB = Math.min(255, Math.round(b * 1.04 + 18));

      // Keep slightly denser particles for midtones & bright features (eyes, smile, golden light)
      if (lum < 0.07 && (row + col) % 2 === 0) continue;

      const jitterX = (Math.random() - 0.5) * scale * 0.35;
      const jitterY = (Math.random() - 0.5) * scale * 0.35;

      points.push({
        tx: offsetX + col * scale + scale / 2 + jitterX,
        ty: offsetY + row * scale + scale / 2 + jitterY,
        sx: Math.random() * canvasW,
        sy: Math.random() * canvasH,
        x: Math.random() * canvasW,
        y: Math.random() * canvasH,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: 1.05 + lum * 1.15,
        color: `rgb(${boostR},${boostG},${boostB})`,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleColor: lum > 0.72 ? '#ffe5ee' : '#ff8fb8'
      });
    }
  }
  return points;
}

export function StarlightPortraitSection() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const gatheredRef = useRef(false);
  const settleRef = useRef(0);
  const rafRef = useRef(null);
  const sizeRef = useRef({ w: 420, h: 446 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [gathered, setGathered] = useState(false);
  const [loading, setLoading] = useState(true);

  const activeMemory = memories[activeIndex];

  useEffect(() => {
    gatheredRef.current = gathered;
  }, [gathered]);

  const loadMemory = useCallback((mem) => {
    setLoading(true);
    const img = new Image();
    img.src = mem.src;
    img.onload = () => {
      const { w, h } = sizeRef.current;
      const next = sampleImageParticles(img, w, h);
      const prev = particlesRef.current;

      // Smoothly inherit current positions when switching between memories
      if (prev.length > 0) {
        for (let i = 0; i < next.length; i += 1) {
          const old = prev[i % prev.length];
          next[i].x = old.x;
          next[i].y = old.y;
          next[i].vx = (Math.random() - 0.5) * 2.4;
          next[i].vy = (Math.random() - 0.5) * 2.4;
        }
      }
      particlesRef.current = next;
      setLoading(false);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, Math.round(rect.width));
      const h = Math.max(280, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      sizeRef.current = { w, h, dpr };
    };

    resize();
    loadMemory(activeMemory);
    window.addEventListener('resize', resize);

    return () => window.removeEventListener('resize', resize);
  }, [activeMemory, loadMemory]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let time = 0;

    const render = () => {
      time += 0.025;
      const { w, h, dpr = 1 } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pts = particlesRef.current;
      const isGathered = gatheredRef.current;
      const ptr = pointerRef.current;

      // Soft night-sky radial background
      const bg = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.72);
      bg.addColorStop(0, '#1f0d24');
      bg.addColorStop(0.6, '#100616');
      bg.addColorStop(1, '#07030b');

      // Smoothly let crisp real photo bloom through after particles arrive
      settleRef.current = isGathered
        ? Math.min(1, settleRef.current + 0.016)
        : Math.max(0, settleRef.current - 0.06);
      const settle = settleRef.current;

      if (settle <= 0.85) {
        ctx.globalAlpha = 1 - settle * 0.92;
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }

      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];

        if (isGathered) {
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;
          const ease = reduceMotion ? 0.35 : 0.1;
          p.vx = p.vx * 0.76 + dx * ease;
          p.vy = p.vy * 0.76 + dy * ease;
        } else {
          const driftX = Math.sin(time * 0.8 + p.twinkleOffset) * 18;
          const driftY = Math.cos(time * 0.65 + p.twinkleOffset) * 16;
          const dx = p.sx + driftX - p.x;
          const dy = p.sy + driftY - p.y;
          p.vx = p.vx * 0.88 + dx * 0.012;
          p.vy = p.vy * 0.88 + dy * 0.012;
        }

        // Gentle finger/mouse scatter aura when interacting
        if (ptr.active) {
          const rx = p.x - ptr.x;
          const ry = p.y - ptr.y;
          const distSq = rx * rx + ry * ry;
          if (distSq < 4200 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 65) * 4.2;
            p.vx += (rx / dist) * force;
            p.vy += (ry / dist) * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        const twinkle = 0.72 + Math.sin(time * 2.2 + p.twinkleOffset) * 0.28;
        ctx.fillStyle = isGathered ? p.color : p.twinkleColor;
        // Once settled, keep particles as a delicate starry shimmer so her HD photo stays crystal clear
        const gatheredAlpha = 0.88 - settle * 0.56;
        ctx.globalAlpha = isGathered ? gatheredAlpha : 0.45 * twinkle + 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isGathered ? p.size * (1 - settle * 0.25) : p.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleToggleGather = () => {
    const next = !gathered;
    setGathered(next);
    if (next && !sessionStorage.getItem('starlight_portrait_notified')) {
      sessionStorage.setItem('starlight_portrait_notified', 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '✨ Magic Alert: She gathered the stars into her face!',
          _captcha: 'false',
          _template: 'table',
          'Status': 'She tapped the Starlight Portrait and saw the stars form her face! ❤️',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(() => {});
    }
  };

  const handleSelectMemory = (idx) => {
    settleRef.current = 0;
    setActiveIndex(idx);
    setGathered(true);
  };

  const updatePointer = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    };
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
  };

  return (
    <section className="starlight-section section-pad">
      <div className="section-heading">
        <p className="eyebrow">
          <Sparkles size={14} /> STARLIGHT MAGIC
        </p>
        <h2>
          When the stars <em>find your face.</em>
        </h2>
        <p>Tap karke dekho — kaise raat ke ye chamakte saare taare sirf ek chehre par aakar judte hain.</p>
      </div>

      <div className="starlight-stage">
        <div
          className={`starlight-frame ${gathered ? 'is-gathered' : ''}`}
          onClick={handleToggleGather}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggleGather();
            }
          }}
          aria-label={gathered ? 'Scatter the stars back to the sky' : 'Gather the stars into her portrait'}
        >
          {/* Subtle glowing aura underneath once stars assemble for crystal-clear warmth */}
          <img
            src={activeMemory.src}
            alt=""
            aria-hidden="true"
            className={`starlight-ghost ${gathered ? 'is-visible' : ''}`}
          />

          <canvas
            ref={canvasRef}
            className="starlight-canvas"
            onPointerMove={updatePointer}
            onPointerDown={updatePointer}
            onPointerLeave={clearPointer}
            onPointerUp={clearPointer}
          />

          {!gathered && !loading && (
            <div className="starlight-hint">
              <Wand2 size={15} />
              <span>Tap anywhere to gather the stars</span>
            </div>
          )}
        </div>

        <div className="starlight-controls">
          <button type="button" className="primary-button starlight-btn" onClick={handleToggleGather}>
            {gathered ? <Shuffle size={15} /> : <Wand2 size={15} />}
            {gathered ? 'Scatter to sky' : 'Gather the stars'}
          </button>

          <div className="memory-pills" role="group" aria-label="Choose photo memory">
            {memories.map((m, idx) => (
              <button
                type="button"
                key={m.id}
                className={`mood-chip ${activeIndex === idx && gathered ? 'is-selected' : ''}`}
                onClick={() => handleSelectMemory(idx)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={gathered ? activeMemory.id : 'scattered'}
            className="starlight-caption"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {gathered ? (
              <>
                <p>“Hazaron sitaaron ki bheed mein bhi… har roshni aakar sirf tere chehre par theherti hai. ✨”</p>
                <span>{activeMemory.caption}</span>
              </>
            ) : (
              <span>Drag your finger over the stars, or tap to call them home ✨</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
