import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, LockKeyhole, Eye, EyeOff, Sparkles } from 'lucide-react';

// 👉 Yahan website ka main password change kar sakte ho (case-insensitive hai)
export const SITE_PASSWORD = 'firstpriority';

export function SiteLock({ onUnlock }) {
  const [value, setValue] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = value.trim().toLowerCase();
    if (!cleaned) {
      setError('Pehle password likho, meri jaan.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (cleaned === SITE_PASSWORD.trim().toLowerCase()) {
      setError('');
      sessionStorage.setItem('site_unlocked', 'true');
      onUnlock();
    } else {
      setError('Ye sahi password nahi hai… dobara try karo.');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <motion.div
      className="site-lock-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="site-lock-glow site-lock-glow-one" aria-hidden="true" />
      <div className="site-lock-glow site-lock-glow-two" aria-hidden="true" />

      <motion.div
        key={shakeKey}
        className="site-lock-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          error
            ? { opacity: 1, y: 0, scale: 1, x: [0, -8, 8, -6, 6, 0] }
            : { opacity: 1, y: 0, scale: 1, x: 0 }
        }
        transition={{ duration: error ? 0.36 : 0.65, ease: 'easeOut' }}
      >
        <div className="site-lock-icon">
          <LockKeyhole size={24} />
        </div>

        <p className="eyebrow">
          <Sparkles size={13} /> PRIVATE UNIVERSE
        </p>

        <h1>
          Just for <em>you.</em>
        </h1>
        <p className="site-lock-sub">
          Ye jagah sirf ek insaan ke liye bani hai.<br />
          Andar aane ke liye password daalo.
        </p>

        <form className="vault-form" onSubmit={handleSubmit}>
          <div className="vault-input-wrap">
            <input
              type={show ? 'text' : 'password'}
              className="vault-input site-lock-input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter password..."
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              autoFocus
            />
            <button
              type="button"
              className="vault-eye-btn"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <p className="vault-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary-button vault-submit">
            <Heart size={15} fill="currentColor" /> Enter Our World
          </button>
        </form>

        <p className="site-lock-footer">MADE WITH LOVE · PRIVATE ACCESS</p>
      </motion.div>
    </motion.div>
  );
}
