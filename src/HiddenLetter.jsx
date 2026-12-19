import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, LockKeyhole, Eye, EyeOff, X, Feather, Send, CheckCircle2 } from 'lucide-react';

const reactionOptions = [
  'Smile aa gayi 😊',
  'Dil bhar aaya 🥹',
  'Aur nakhre karungi 😤',
  'Miss you ❤️'
];

// 👉 Yahan apna secret word / code change kar sakte ho (case-insensitive hai)
export const SECRET_CODE = 'merijaan';

export function VaultModal({ open, onClose, onUnlock }) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setCode('');
    setError('');
    setShowCode(false);
    const timer = setTimeout(() => inputRef.current?.focus(), 120);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = code.trim().toLowerCase();
    if (!cleaned) {
      setError('Pehle secret word likho, meri jaan.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (cleaned === SECRET_CODE.trim().toLowerCase()) {
      setError('');
      setCode('');
      onUnlock();
    } else {
      setError('Ye wo secret word nahi hai... dobara try karo.');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="vault-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            key={shakeKey}
            className="vault-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vault-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={
              error
                ? { opacity: 1, scale: 1, y: 0, x: [0, -8, 8, -6, 6, 0] }
                : { opacity: 1, scale: 1, y: 0, x: 0 }
            }
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: error ? 0.38 : 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vault-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="vault-icon">
              <LockKeyhole size={22} />
            </div>

            <p className="eyebrow">PRIVATE CORNER</p>
            <h3 id="vault-title">
              Sirf <em>tere</em> liye.
            </h3>
            <p className="vault-sub">
              Ye jagah baaki duniya se chhupa kar rakhi hai. Secret word daalo jo maine bataya tha.
            </p>

            <form className="vault-form" onSubmit={handleSubmit}>
              <div className="vault-input-wrap">
                <input
                  ref={inputRef}
                  type={showCode ? 'text' : 'password'}
                  className="vault-input"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter secret word..."
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                />
                <button
                  type="button"
                  className="vault-eye-btn"
                  onClick={() => setShowCode((s) => !s)}
                  aria-label={showCode ? 'Hide word' : 'Show word'}
                >
                  {showCode ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {error && (
                <p className="vault-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="primary-button vault-submit">
                <Heart size={15} fill="currentColor" /> Open My Hidden Letter
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HiddenLetterSection({ onLock }) {
  const sectionRef = useRef(null);
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [replyError, setReplyError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
    return () => clearTimeout(timer);
  }, []);

  const handleSendReply = async (e) => {
    e.preventDefault();
    const trimmed = note.trim();
    if (!selectedMood && !trimmed) {
      setReplyError('Pehle ek feeling select karo ya ek chhoti si line likho.');
      return;
    }
    setReplyError('');
    setStatus('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '💗 Secret Reply: She replied to your Hidden Letter!',
          _captcha: 'false',
          _template: 'table',
          'Feeling / Mood': selectedMood || 'Not selected',
          'Her Message': trimmed || '(No text — she only sent her feeling)',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
    } catch {
      setStatus('error');
      setReplyError('Abhi send nahi ho paya — ek baar phir try karo.');
    }
  };

  return (
    <motion.section
      ref={sectionRef}
      id="hidden-letter"
      className="hidden-letter-section section-pad"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="hidden-letter-glow" />
      <div className="hidden-letter-card">
        <div className="hidden-seal">
          <Feather size={21} />
        </div>
        <p className="eyebrow hidden-eyebrow">LOCKED AWAY · JUST FOR YOU</p>
        <h2>
          A letter the world<br />
          <em>was never meant to see.</em>
        </h2>
        <p className="hidden-subtitle">
          Ye sirf mere aur tere beech ki baat hai.
        </p>

        <div className="letter-content hidden-letter-content">
          <p className="letter-salutation">Meri Jaan,</p>

          <p>
            Ye wala khat maine baaki sab se chhupa kar rakha hai... kyunki ye lafz poori duniya ke liye nahi hain. Ye bas mere aur tere darmiyan ki ek mehfooz, chhoti si duniya hai — jahan koi teesra aa kar dekh bhi na sake, jahan bas tu ho, teri muskaan ho, aur mere dil ke sabse sacche ehsaas hon.
          </p>

          <p>
            Mujhe pata hai tera past kitna mushkil aur bura raha hai. Tune itna kuch saha hai, itni baar bina kisi wajah ke tooti hai, itna suffer kiya hai... ki kabhi-kabhi shayad khud se hi sawal kar leti hogi ki <em>“aakhir mere saath hi aisa kyu hua?”</em>
          </p>

          <p>
            Aaj bas ek baar meri aankhon mein dekh kar is baat ko apne dil ke sabse gehre kone mein utaar le — <strong>us sab mein teri koi galti nahi thi. Bilkul bhi nahi.</strong> Agar kisi ne teri qadar nahi ki, agar kisi ne tujhe dard diya, agar halaat tere saath na-insaaf rahe... toh usme tera koi kasoor nahi tha. Dil se pyaar karna ya kisi par sachha bharosa karna kabhi galti nahi hoti — wo toh tere saaf dil ki khoobsurti hai. Galti unki thi jo tujhe samajh hi nahi sake.
          </p>

          <p>
            Aur main samajhta hoon, jab insaan ne itna dard dekha ho toh phir se bharosa karne mein thoda darr lagta hai. Dil kehta hai, <em>“kahin ye bhi waisa hi na nikal jaye?”</em> Isliye aaj main koi badi-badi baatein nahi karunga... bas dil se ek seedha sa wada karta hoon: <strong>Main waisa nahi hoon.</strong> Main kabhi teri khamoshi ko nazarandaz nahi karunga, na tujhe kabhi ye mehsoos hone dunga ki teri feelings zyada hain ya tu kisi par bojh hai. Jab bhi purani yaadein dil bhari karein, tujhe strong banne ka dikhawa nahi karna padega — tu bas mere paas aa jana. Main tujhe judge nahi karunga, ilzaam nahi lagaunga... bas chup-chaap tujhe samajhunga aur tera haath thame rakhunga.
          </p>

          <p>
            Aur ab sunn... is sab ke beech ek sabse khoobsurat sach ye bhi hai ki <em>mujhe tujhmein kya-kya beinteha pasand hai.</em>
          </p>

          <p>
            Mujhe tera wo <em>bachchon wala reaction</em> itna pyaara lagta hai na, jab chhoti si baat pe tu ekdum khush ho jaati hai ya excited ho kar bolne lagti hai — kasam se teri us maasoomiyat ko dekh kar lagta hai jaise waqt wahin tham jaye. Aur teri <strong>smile</strong>... uff, wo toh mere pure din ka sabse haseen sukoon hai. Jaise hi tu muskurati hai na, meri saari thakan aur duniya bhar ki pareshaniyan ek pal mein kahin kho jaati hain.
          </p>

          <p>
            Aur tera wo <em>muh banana</em>... arre yaar, har baar koi <strong>naye tarike ka muh</strong> kaise bana leti hai tu? Kabhi gussa wala, kabhi cute sa, kabhi bina kisi baat ke bilkul alag sa — tujhe shayad andaza bhi nahi ki mujhe tera har ek face kitna adorable lagta hai. Tu samne se muh bana kar baithti hai, aur main bas chup-chaap tujhe dekh kar muskurata rehta hoon.
          </p>

          <p>
            Rahi baat tere <strong>saare nakhron</strong> ki... toh sunn, tere har ek nakhre mere sar aankhon par. Chahe chhoti si baat pe rooth jana ho, thoda sa pyaara drama karna ho, ya manane ke liye hazaar baar puchwana ho — mujhe tera har nakhra dil se pasand hai. Kisi aur ke liye shayad ye sab zyada ho, par mere liye toh yehi sab cheezein tujhe mera sabse khaas, sabse naseeb wala insaan banati hain.
          </p>

          <div className="hidden-promises">
            <p className="hidden-promises-title">Aaj tujhse kuch dil ke sacche waade:</p>
            <ul>
              <li><span>01</span>Main wada karta hoon ki kabhi tera dil dukhane ki wajah nahi banunga — <strong>main waisa nahi hoon</strong>, aur teri qadar hamesha sabse upar rakhunga.</li>
              <li><span>02</span>Main wada karta hoon ki tere saare nakhre, tera roothna, aur tere har naye tarike ke muh banane ko hamesha pyaar aur sabr se jhelunga aur tujhe manata rahunga.</li>
              <li><span>03</span>Main wada karta hoon ki tere bachchon wale reactions, teri maasoomiyat aur teri wo khoobsurat smile kabhi kam nahi hone dunga.</li>
              <li><span>04</span>Main wada karta hoon ki halaat chahe jaise bhi hon, tera haath kabhi nahi chhodunga — teri khamoshi mein bhi, teri hansi mein bhi, hamesha tere paas aur tere saath rahunga.</li>
            </ul>
          </div>

          <p>
            Aur agar tujhe ab bhi ye jaanna ho na ki <strong>tu mere liye kya hai?</strong>
          </p>

          <p>
            Sach bolun toh <em>“pasand hai”</em>, <em>“special hai”</em>, ya <em>“zaroori hai”</em> — ye sab lafz bohot chhote pad jaate hain. Mere liye tu koi ek chhota sa hissa nahi hai meri zindagi ka... <strong>tu mera sab kuch hai.</strong> Meri subah ka pehla khayal, mere din bhar ki muskaan, meri raat ka itminaan, aur meri har dua ka sabse pyaara naam — sab kuch tujhse hi mukammal hota hai. Jab tu hansti hai toh dil ko sukoon milta hai, jab tu pareshan hoti hai toh mera apna mann bechain ho jaata hai. Main jab bhi apne kal ke baare mein sochta hoon na, us tasveer mein sabse pehle tera hi chehra hota hai.
          </p>

          <p className="letter-highlight hidden-letter-highlight">
            Tera past chahe jaisa bhi raha ho, ab tu kabhi akeli nahi hai. Tu bas aise hi rehna — apni smile, apne bachchon wale reactions, apne saare nakhron aur un naye-naye muh banane ke saath... kyunki mujhe teri har ek adaa se ishq hai, aur mere liye tu mera ghar, mera sukoon, aur mera sab kuch hai. ❤️
          </p>

          <div className="hidden-shayari">
            <p>
              Har gham tera ab mera hai, tu bas muskuraya kar,<br />
              Chhupa rakha hai tujhe duniya se, tu chupke se aaya kar.<br />
              Tere nakhre, tera roothna, wo pyaare se muh banana,<br />
              Is dil ko azeez hai har adaa teri… tu bas yunhi sataya kar. ✨
            </p>
          </div>

          <p className="signature">
            Hamesha sirf tera, <span>Rehan ❤️</span>
          </p>
        </div>

        <div className="hidden-reply-box">
          <p className="eyebrow">PRIVATE REPLY · STRAIGHT TO ME</p>
          <h4>Padh kar <em>kaisa laga?</em></h4>
          <p className="hidden-reply-sub">
            Ek mood choose kar ya jo dil mein ho likh de — ye seedha sirf mere paas aayega.
          </p>

          {status === 'sent' ? (
            <motion.div
              className="hidden-reply-sent"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 size={22} />
              <p>
                Mil gaya mujhe tera message…<br />
                <em>ab meri baari muskurane ki! ❤️</em>
              </p>
              <button
                type="button"
                className="scratch-reset"
                onClick={() => {
                  setStatus('idle');
                  setSelectedMood('');
                  setNote('');
                }}
              >
                Send one more note
              </button>
            </motion.div>
          ) : (
            <form className="hidden-reply-form" onSubmit={handleSendReply}>
              <div className="mood-chips">
                {reactionOptions.map((mood) => (
                  <button
                    type="button"
                    key={mood}
                    className={`mood-chip ${selectedMood === mood ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedMood((prev) => (prev === mood ? '' : mood));
                      if (replyError) setReplyError('');
                    }}
                  >
                    {mood}
                  </button>
                ))}
              </div>

              <textarea
                className="hidden-reply-textarea"
                rows={3}
                maxLength={600}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (replyError) setReplyError('');
                }}
                placeholder="Kuch kehna ho toh yahan likh de, meri jaan..."
              />

              {replyError && (
                <p className="vault-error" role="alert">
                  {replyError}
                </p>
              )}

              <button
                type="submit"
                className="primary-button hidden-reply-submit"
                disabled={status === 'sending'}
              >
                <Send size={15} /> {status === 'sending' ? 'Sending...' : 'Send to Rehan'}
              </button>
            </form>
          )}
        </div>

        <button
          type="button"
          className="secret-button hidden-lock-btn"
          onClick={onLock}
        >
          <LockKeyhole size={14} /> Lock &amp; hide this letter again
        </button>
      </div>
    </motion.section>
  );
}
