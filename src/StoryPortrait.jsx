import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, Sparkles, ZoomOut, ChevronRight, X } from 'lucide-react';
import smilePortrait from './assets/her-story-portrait.jpg';
import sideHeartsImg from './assets/her-side-hearts-crop.jpg';
import goldenTopImg from './assets/her-golden-top.jpg';
import goldenBottomImg from './assets/her-golden-bottom.jpg';

const hotspots = [
  {
    id: 'eyes',
    title: 'In Aankhon Mein',
    tag: '01 · HER EYES',
    x: 53,
    y: 32.5,
    zoom: 2.15,
    note: 'In aankhon ne past mein bahut kuch saha hai… par jab tu khul kar hansti hai na, itni chhoti ho jaati hain ki lagta hai abhi yahin so jayegi. 😂 Kasam se, inmein wo bachchon wali chamak dekh kar dua karta hoon ki kabhi aansu na aayein — bas yahi khushi rahe. ❤️'
  },
  {
    id: 'smile',
    title: 'Ye Khoobsurat Smile',
    tag: '02 · HER SMILE',
    x: 50.5,
    y: 44.5,
    zoom: 2.25,
    note: 'Meri saari thakan, saara gussa, aur duniya bhar ka shor — bas is ek muskaan pe haar jaate hain. Waise sach bataun? Itna pyaara tu sirf do hi time hansti hai… ek jab khush ho, aur ek jab mera mazaak uda rahi ho. 😌❤️'
  },
  {
    id: 'nosepin',
    title: 'Chhoti Si Nose Pin & Nakhre',
    tag: '03 · LITTLE DETAILS',
    x: 49.5,
    y: 38.5,
    zoom: 2.45,
    note: 'Ye chhoti si nose pin aur iske upar tera wo naye-naye tarike ka muh banana… bhai koi dictionary bana do tere expressions ki, warna samajhne mein mujhe PHD karni padegi! Par kya karoon, inhi harqaton pe toh aur zyada fida hoon. 😂💗'
  },
  {
    id: 'aura',
    title: 'Bilkul Real, Bilkul Tu',
    tag: '04 · YOUR AURA',
    x: 41,
    y: 23,
    zoom: 1.75,
    note: 'Bina kisi dikhawe ke, thodi si ziddi, thodi si drama queen, aur poori ki poori bachchon jaisi — tu jaisi hai na, waisi hi mere liye duniya ki sabse haseen insaan hai. (Haan, gussa hone pe thodi khatarnak bhi lagti hai, par cute wali! 😌❤️)'
  },
  {
    id: 'heart',
    title: 'Tera Saaf Dil',
    tag: '05 · YOUR HEART',
    x: 57,
    y: 66,
    zoom: 1.85,
    note: 'Itna kuch dekhne ke baad bhi itna saaf aur pyaara dil rakhna aasaan nahi hota. Ab befikar reh — is dil ko sambhalna meri zimmedari hai… aur tere saare drama ka subscription bhi lifetime le liya hai maine. Tu mera sab kuch hai. ❤️'
  }
];

const galleryMoments = [
  {
    id: 'hearts',
    src: sideHeartsImg,
    label: 'Peaceful Moments',
    caption: 'Yahan itni pyaari aur shaant lag rahi hai na… jaise 5 minute pehle koi nakhra kiya hi nahi tha. (Aur upar wale hearts? Bilkul mere dimaag ki halat! 💗)'
  },
  {
    id: 'golden-top',
    src: goldenTopImg,
    label: 'Sunrise Profile',
    caption: 'Subah ke sunrise ki roshni bhi tujhpe aakar soch rahi hogi — “accha hua main jaldi nikal aaya, itna haseen view jo mil gaya!” ☀️'
  },
  {
    id: 'golden-bottom',
    src: goldenBottomImg,
    label: 'Quiet Smile',
    caption: 'Ye halka sa muskurana kaafi hai mere poore din ke sukoon ke liye… bas itna hi cute reh, warna mujhe roz naye bahane dhoondhne padenge tujhe dekhne ke! 😂❤️'
  }
];

export function StoryPortraitSection() {
  const [activeId, setActiveId] = useState(null);
  const [visited, setVisited] = useState([]);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const activeSpot = hotspots.find((h) => h.id === activeId) || null;
  const allVisited = visited.length === hotspots.length;

  const handleSelectSpot = (spot) => {
    setActiveId(spot.id);
    if (!visited.includes(spot.id)) {
      const next = [...visited, spot.id];
      setVisited(next);
      if (next.length === hotspots.length && !sessionStorage.getItem('story_portrait_notified')) {
        sessionStorage.setItem('story_portrait_notified', 'true');
        fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: '🥹 Emotional Alert: She read all 5 story spots on her photo!',
            _captcha: 'false',
            _template: 'table',
            'Status': 'She zoomed into her eyes, smile, nose pin, aura & heart and read every note! ❤️',
            'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          })
        }).catch(() => {});
      }
    }
  };

  const handleNext = () => {
    if (!activeSpot) {
      handleSelectSpot(hotspots[0]);
      return;
    }
    const idx = hotspots.findIndex((h) => h.id === activeSpot.id);
    const nextIdx = (idx + 1) % hotspots.length;
    handleSelectSpot(hotspots[nextIdx]);
  };

  const zoomStyle = activeSpot
    ? {
        transformOrigin: `${activeSpot.x}% ${activeSpot.y}%`,
        transform: `scale(${activeSpot.zoom})`
      }
    : {
        transformOrigin: '50% 45%',
        transform: 'scale(1)'
      };

  return (
    <section className="story-portrait-section section-pad">
      <div className="section-heading">
        <p className="eyebrow">
          <Eye size={14} /> HOW MY EYES SEE YOU
        </p>
        <h2>
          Tap the glowing <em>dots.</em>
        </h2>
        <p>Har ek chhote dot par ek baat chhupi hai — jo main tujhe dekh kar mehsoos karta hoon.</p>
      </div>

      <div className="story-layout">
        <div className="story-frame-wrap">
          <div className="story-frame">
            <div className="story-zoom-layer" style={zoomStyle}>
              <img
                src={smilePortrait}
                alt="Her radiant smile"
                className="story-photo"
              />
              {hotspots.map((spot) => {
                const isActive = activeSpot?.id === spot.id;
                const isDone = visited.includes(spot.id);
                return (
                  <button
                    type="button"
                    key={spot.id}
                    className={`story-dot ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    onClick={() => handleSelectSpot(spot)}
                    aria-label={spot.title}
                  >
                    <span className="story-dot-ring" aria-hidden="true" />
                    <span className="story-dot-core" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="story-vignette" aria-hidden="true" />
          </div>

          <div className="story-progress-row">
            <span>
              {visited.length} / {hotspots.length} discovered
            </span>
            {activeSpot && (
              <button
                type="button"
                className="scratch-reset"
                onClick={() => setActiveId(null)}
              >
                <ZoomOut size={13} /> Zoom out
              </button>
            )}
          </div>
        </div>

        <div className="story-panel">
          <AnimatePresence mode="wait">
            {activeSpot ? (
              <motion.div
                key={activeSpot.id}
                className="story-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
              >
                <p className="eyebrow">{activeSpot.tag}</p>
                <h3>{activeSpot.title}</h3>
                <p className="story-note">{activeSpot.note}</p>
                <div className="story-card-actions">
                  <button type="button" className="primary-button story-next-btn" onClick={handleNext}>
                    Next detail <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="story-outline-btn"
                    onClick={() => setActiveId(null)}
                  >
                    Full photo
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intro"
                className="story-card story-card-intro"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
              >
                <div className="story-intro-icon">
                  <Sparkles size={20} />
                </div>
                <h3>Meri aankhon se <em>khud ko dekh.</em></h3>
                <p className="story-note">
                  Photo par chamak rahe har dot ko tap kar — ya seedha neeche se start kar.
                  Main tujhe batana chahta hoon ki mujhe tere chehre ki har ek baat kyun itni azeez hai.
                </p>
                <button
                  type="button"
                  className="primary-button story-next-btn"
                  onClick={() => handleSelectSpot(hotspots[0])}
                >
                  <Heart size={15} fill="currentColor" /> Start reading
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {allVisited && (
              <motion.div
                className="story-complete-banner"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Heart size={16} fill="currentColor" />
                <p>
                  “Har ek hissa tera, har ek adaa teri (nakhron ke saath!)… bas yahi meri poori duniya hai. ❤️”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mini gallery showcasing the rest of her uploaded photos */}
      <div className="moment-strip">
        {galleryMoments.map((item) => (
          <motion.button
            type="button"
            key={item.id}
            className="moment-card"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setLightbox(item)}
          >
            <img src={item.src} alt={item.label} loading="lazy" />
            <div className="moment-overlay">
              <span>{item.label}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="vault-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="presentation"
          >
            <motion.div
              className="moment-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.label}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="vault-close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
              >
                <X size={18} />
              </button>
              <img src={lightbox.src} alt={lightbox.label} />
              <div className="moment-lightbox-caption">
                <p className="eyebrow">{lightbox.label.toUpperCase()}</p>
                <p>{lightbox.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
