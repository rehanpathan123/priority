import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Moon, CloudRain, Flame, Sparkles, X } from 'lucide-react';

const envelopes = [
  {
    id: 'sad',
    label: 'Open when…',
    title: 'Jab udaas ho',
    icon: CloudRain,
    accent: '#9ec5ff',
    salutation: 'Sunn na, meri jaan…',
    note: 'Aaj agar dil bhari hai toh zaroori nahi ki tu zabardasti muskuraye. Thodi der bas shaant baith, mujhe call ya text kar — kuch bolne ka mann na ho toh bhi chalega. Main bas chup-chaap tere saath reh kar tera mood halka kar dunga. Tu akeli kabhi nahi hai.',
    closing: 'Hamesha tere paas — Rehan'
  },
  {
    id: 'angry',
    label: 'Open when…',
    title: 'Jab mujhse gussa ho',
    icon: Flame,
    accent: '#ff90a8',
    salutation: 'Okay, pehle ek deep breath…',
    note: 'Gussa aana tera poora haq hai — chahe meri galti ho ya na ho. Bas ek kaam mat karna: chup-chaap khud ko door mat karna. Aakar mujhe daant le, apna wo cute wala gussa muh bana le, aur jab thodi thandi ho jaye toh yaad rakhna ki meri narazgi se zyada mujhe teri smile ki fikar hai. Sorry in advance! ❤️',
    closing: 'Tera permanent fan — Rehan'
  },
  {
    id: 'nakhre',
    label: 'Open when…',
    title: 'Jab nakhre karne ka mann ho',
    icon: Sparkles,
    accent: '#f7b2d9',
    salutation: 'Ji madam, hazir hoon…',
    note: 'Aaj jitne nakhre karne hain, bina kisi limit ke kar le. Chhoti baat pe roothna ho, drama karna ho, ya phir koi bilkul naya wala muh banana ho — sab manzoor hai. Sach bolun toh mujhe tere ye bachchon wale reactions aur nakhre uthana hi sabse zyada pasand hai. Shuru ho ja!',
    closing: 'Nakhra handler on duty — Rehan'
  },
  {
    id: 'sleep',
    label: 'Open when…',
    title: 'Jab neend na aa rahi ho',
    icon: Moon,
    accent: '#c79aff',
    salutation: 'Abhi tak jaag rahi hai?',
    note: 'Agar dimaag mein faltu khayal ghoom rahe hain ya purani baatein tang kar rahi hain, toh phone neeche mat rakhna jab tak mujhse do minute baat na ho jaye. Ankhein band kar, itna yaad rakh ki koi hai jo tujhe apni har raat ki aakhiri dua mein maangta hai. Sukoon se so ja, meri jaan.',
    closing: 'Goodnight, sapno mein milte hain — Rehan'
  },
  {
    id: 'forget',
    label: 'Open when…',
    title: 'Jab bhool jao tu mere liye kya hai',
    icon: Heart,
    accent: '#ff6fa8',
    salutation: 'Ek second ruk aur padh…',
    note: 'Tu mere liye koi option, aadat, ya sirf ek khubsurat baat nahi hai. Tu mera sukoon hai, mere din bhar ki sabse pyaari wajah hai, aur meri poori duniya ka sabse khaas hissa hai. Jitni baar bhi bhool jaye, main tujhe dobara yaad dilaunga — tu mera sab kuch hai.',
    closing: 'Hamesha sirf tera — Rehan ❤️'
  }
];

export function OpenWhenSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  const handleOpenEnvelope = (item) => {
    setActive(item);
    const key = `openwhen_${item.id}_notified`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `💌 She opened: "${item.title}"`,
          _captcha: 'false',
          _template: 'table',
          'Envelope': item.title,
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(() => {});
    }
  };

  return (
    <section className="open-when-section section-pad">
      <div className="section-heading">
        <p className="eyebrow">
          <Mail size={14} /> LITTLE SEALED NOTES
        </p>
        <h2>
          Open when you <em>need me.</em>
        </h2>
        <p>Har mood ke liye ek chhota sa lifafa — jab dil kahe, tap karke khol lena.</p>
      </div>

      <div className="envelope-grid">
        {envelopes.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.button
              type="button"
              key={item.id}
              className="envelope-card"
              style={{ '--env-accent': item.accent }}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenEnvelope(item)}
            >
              <span className="envelope-flap" aria-hidden="true" />
              <span className="envelope-seal" aria-hidden="true">
                <Icon size={17} />
              </span>
              <span className="envelope-eyebrow">{item.label}</span>
              <span className="envelope-title">{item.title}</span>
              <span className="envelope-cta">Tap to open</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="vault-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActive(null)}
            role="presentation"
          >
            <motion.div
              className="envelope-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="envelope-modal-title"
              style={{ '--env-accent': active.accent }}
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 16 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="vault-close"
                onClick={() => setActive(null)}
                aria-label="Close note"
              >
                <X size={18} />
              </button>

              <div className="envelope-modal-seal">
                <active.icon size={21} />
              </div>

              <p className="eyebrow">OPEN WHEN</p>
              <h3 id="envelope-modal-title">{active.title}</h3>

              <div className="envelope-modal-body">
                <p className="envelope-salutation">{active.salutation}</p>
                <p>{active.note}</p>
                <p className="envelope-closing">{active.closing}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
