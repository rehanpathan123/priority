import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, EyeOff, Sparkles, KeyRound } from 'lucide-react';

// 👉 Yahan website ka main password change kar sakte ho (case-insensitive hai)
export const SITE_PASSWORD = 'firstpriority';

const CHAIN_LINKS = 24;

function ChainArm({ className, unlocking, delay = 0 }) {
  return (
    <div className={`chain-arm-anchor ${className}`} aria-hidden="true">
      <motion.div
        className="chain-arm-inner"
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={
          unlocking
            ? { x: 260, y: 26, rotate: 8, opacity: 0 }
            : { x: 0, y: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {Array.from({ length: CHAIN_LINKS }).map((_, idx) => (
          <span
            key={idx}
            className={`chain-link ${idx % 2 === 0 ? 'chain-link-flat' : 'chain-link-edge'}`}
          />
        ))}
      </motion.div>
    </div>
  );
}

function HeartPadlock({ unlocking, isShaking }) {
  return (
    <motion.div
      className={`chain-padlock-wrap ${isShaking ? 'is-shaking' : ''}`}
      animate={
        unlocking
          ? { scale: [1, 1.12, 0.98], y: [0, -4, 6] }
          : { y: [0, -3, 0] }
      }
      transition={
        unlocking
          ? { duration: 0.65, ease: 'easeOut' }
          : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <AnimatePresence>
        {unlocking && (
          <motion.span
            className="unlock-burst-ring"
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0.95 }}
            animate={{ scale: 2.8, opacity: 0 }}
            transition={{ duration: 0.78, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <svg
        className="heart-padlock-svg"
        viewBox="0 0 120 126"
        width="104"
        height="110"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shackleMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8e8ee" />
            <stop offset="28%" stopColor="#c4a6b5" />
            <stop offset="56%" stopColor="#6f5868" />
            <stop offset="82%" stopColor="#e8c8d5" />
            <stop offset="100%" stopColor="#8d6f7f" />
          </linearGradient>
          <linearGradient id="heartBody" x1="18%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#ff76a9" />
            <stop offset="35%" stopColor="#cc3372" />
            <stop offset="72%" stopColor="#7e1a4a" />
            <stop offset="100%" stopColor="#490f2d" />
          </linearGradient>
          <linearGradient id="heartRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffdbe8" />
            <stop offset="45%" stopColor="#e79db9" />
            <stop offset="100%" stopColor="#7d3b5c" />
          </linearGradient>
          <radialGradient id="heartHighlight" cx="35%" cy="28%" r="48%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        {/* Curved Metallic Shackle — pops open on right hinge when unlocked */}
        <motion.g
          style={{ transformOrigin: '80px 56px' }}
          animate={
            unlocking
              ? { y: -15, rotate: 26 }
              : { y: 0, rotate: 0 }
          }
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M39 58 V37 C39 18 81 18 81 37 V58"
            fill="none"
            stroke="url(#shackleMetal)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M42 52 V37 C42 22 78 22 78 37"
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Heart Padlock Body */}
        <path
          d="M60 114 C60 114 14 86 14 57 C14 40 28 31 41 36 C50 39 56 47 60 53 C64 47 70 39 79 36 C92 31 106 40 106 57 C106 86 60 114 60 114 Z"
          fill="url(#heartBody)"
          stroke="url(#heartRim)"
          strokeWidth="2.8"
        />
        <path
          d="M60 110 C60 110 18 84 18 57 C18 43 30 35 41 39 C49 42 55 49 60 56 C65 49 71 42 79 39 C90 35 102 43 102 57 C102 84 60 110 60 110 Z"
          fill="url(#heartHighlight)"
        />

        {/* Keyhole */}
        <circle
          cx="60"
          cy="68"
          r="7.5"
          fill={unlocking ? '#fff0f6' : '#1b0714'}
          stroke={unlocking ? '#ffc2d9' : 'rgba(255,198,219,0.45)'}
          strokeWidth="1.6"
        />
        <path
          d="M56.2 72 L53.5 89 H66.5 L63.8 72 Z"
          fill={unlocking ? '#fff0f6' : '#1b0714'}
          stroke={unlocking ? '#ffc2d9' : 'rgba(255,198,219,0.45)'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function SiteLock({ onUnlock }) {
  const [value, setValue] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const timerRef = useRef(null);
  const shakeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const triggerShake = () => {
    setIsShaking(false);
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = setTimeout(() => setIsShaking(false), 450);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (unlocking) return;

    const cleaned = value.trim().toLowerCase();
    if (!cleaned) {
      setError('Pehle chaabi (password) daalo, meri jaan.');
      triggerShake();
      return;
    }
    if (cleaned === SITE_PASSWORD.trim().toLowerCase()) {
      setError('');
      setUnlocking(true);
      sessionStorage.setItem('site_unlocked', 'true');
      timerRef.current = setTimeout(() => {
        onUnlock();
      }, 1050);
    } else {
      setError('Ye sahi chaabi nahi hai… lock abhi band hai.');
      triggerShake();
    }
  };

  return (
    <motion.div
      className={`site-lock-screen chain-lock-screen ${unlocking ? 'is-unlocking' : ''}`}
      initial={{ opacity: 0 }}
      animate={unlocking ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
      transition={unlocking ? { duration: 0.45, delay: 0.58 } : { duration: 0.45, ease: 'easeOut' }}
    >
      <div className="site-lock-glow site-lock-glow-one" aria-hidden="true" />
      <div className="site-lock-glow site-lock-glow-two" aria-hidden="true" />

      {/* Four heavy metallic chain arms locked diagonally across the screen */}
      <div
        className={`chain-overlay ${isShaking ? 'is-shaking' : ''}`}
        aria-hidden="true"
      >
        <ChainArm className="chain-tl" unlocking={unlocking} delay={0.1} />
        <ChainArm className="chain-tr" unlocking={unlocking} delay={0.14} />
        <ChainArm className="chain-bl" unlocking={unlocking} delay={0.08} />
        <ChainArm className="chain-br" unlocking={unlocking} delay={0.17} />
      </div>

      <motion.div
        className={`site-lock-card chain-lock-card ${unlocking ? 'is-unlocking' : ''} ${isShaking ? 'is-shaking' : ''}`}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          unlocking
            ? { opacity: 0.92, y: -12, scale: 1.03 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <HeartPadlock unlocking={unlocking} isShaking={isShaking} />

        <p className="eyebrow">
          <Sparkles size={13} /> {unlocking ? 'CHAINS UNLOCKED' : 'CHAINED & LOCKED'}
        </p>

        <h1>
          {unlocking ? (
            <>Welcome <em>home.</em></>
          ) : (
            <>Just for <em>you.</em></>
          )}
        </h1>

        <p className="site-lock-sub">
          {unlocking ? (
            <>Tala khul gaya… ab sirf tere liye. ❤️</>
          ) : (
            <>
              Ye duniya taale aur zanjeeron mein band hai.<br />
              Sirf sahi password se khulegi.
            </>
          )}
        </p>

        <form className="vault-form" onSubmit={handleSubmit}>
          <div className="vault-input-wrap">
            <KeyRound size={15} className="chain-input-key" aria-hidden="true" />
            <input
              type={show ? 'text' : 'password'}
              className="vault-input site-lock-input chain-lock-input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter secret password..."
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              disabled={unlocking}
              autoFocus
            />
            <button
              type="button"
              className="vault-eye-btn"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
              disabled={unlocking}
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <p className="vault-error chain-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary-button vault-submit chain-submit" disabled={unlocking}>
            <Heart size={15} fill="currentColor" />
            {unlocking ? 'Unlocking chains…' : 'Unlock the Chains'}
          </button>
        </form>

        <p className="site-lock-footer">CHAINED WITH LOVE · ONLY ONE KEY</p>
      </motion.div>
    </motion.div>
  );
}
