import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, LockKeyhole, Eye, EyeOff, X, Sparkles, CheckCircle2, Send } from 'lucide-react';

// 👉 Yahan is top hidden letter ka secret word change kar sakte ho (case-insensitive hai)
export const TOP_LETTER_CODE = 'mansi';

const qaBlocks = [
  {
    num: '01',
    question: '“Jaise abhi chhoti cheezein karta hai — chocolate, website aur sab — kya aage bhi karega?”',
    answer: [
      'Sach bolun, Mansi? Mere liye ye koi impress karne wala “starting phase” nahi hai. Main ye sab isliye nahi karta ki rishta naya hai — main ye isliye karta hoon kyunki mujhe tera wo bachchon jaisa khush hona aur teri aankhon ki chamak dekhna sach mein accha lagta hai.',
      'Waqt ke saath shayad tareeke thode badal jayein — kabhi chocolate ki jagah tere pasand ka khaana, kabhi website ki jagah tere paas baith kar seedhe sab keh dena — par tujhe special mehsoos karwane ki meri koshish kabhi purani nahi hogi. Main wada karta hoon, tere liye effort karna meri aadat hai, koi formality nahi.'
    ]
  },
  {
    num: '02',
    question: '“Jab ladai hoti hai toh tu pehla call nahi karta… kya aage bhi nahi karega?”',
    answer: [
      'Yahan main koi bahana nahi banaunga — tu bilkul sahi keh rahi hai. Kai baar gusse ya chup rehne ki wajah se maine pehla call nahi kiya, aur mujhe sach mein bura lagta hai ye soch kar ki us waqt tujhe kitna akela ya unimportant laga hoga. Us har baar ke liye dil se sorry.',
      'Aaj tujhse ek seedha sa wada karta hoon: jab baat mere aur tere beech ki hogi, tab “pehle kaun call karega” wala ego beech mein nahi aayega. Pehla call, pehla message, aur baat suljhane ka pehla kadam — jahan tujhe meri zaroorat hogi, main khud aage badh kar aaunga. Kyunki mujhe ladai jeetni nahi hai… mujhe bas tujhe khona nahi hai.'
    ]
  },
  {
    num: '03',
    question: '“Starting mein itni ladai… kya ye bade issue ban gaye toh? Aur agar dono gusse mein hon toh kaun solve karega?”',
    answer: [
      'Main tujhe jhooth nahi bolunga ki “ye ladai nahi hai” ya tere darr ko chhota kar doon. Tera darna bilkul jaayaz hai, kyunki tu is rishte ko dil se nibha rahi hai. Starting mein chhote clash isliye hote hain kyunki do alag dil ek-dusre ke mood, aadat aur purane zakhmon ko samajhna seekh rahe hote hain.',
      'Aur jab kabhi hum dono hi bahut gusse mein hon, toh ek rule pakka: hum ek-dusre ke khilaaf nahi, bas us problem ke khilaaf khade honge. Thodi der saans lenge, thande honge, par baat adhoori chhod kar sone ya door jaane nahi denge. Aur agar kisi din dono chup honge, toh main koshish karunga ki us khamoshi ko todne wala pehla insaan main hi banun.'
    ]
  },
  {
    num: '04',
    question: '“Abhi bina bole samajhta hai… aage agar mere bolne par bhi nahi samjha toh?”',
    answer: [
      'Meri poori koshish hamesha yahi rahegi ki mujhe tujhe baar-baar samjhana na pade. Par haan, main bhi insaan hoon — agar kabhi galti se koi baat mujhse chook jaye, toh tu bas ek baar seedhe aa kar keh dena.',
      'Main wada karta hoon ki tere bolne ko kabhi nazarandaz nahi karunga, na taalunga. Teri chhoti se chhoti baat — chahe tu dheere se kahe ya naraz ho kar — mere liye hamesha sunne aur samajhne ke qaabil rahegi.'
    ]
  },
  {
    num: '05',
    question: '“Time ke saath meri priority, care ya value kam ho gayi toh?”',
    answer: [
      'Log kisi ko starting mein sirf isliye value dete hain kyunki wo naya hota hai. Mere saath ulta hai — jitni zyada tu meri zindagi mein aa rahi hai, utni hi zyada mujhe teri zaroorat aur teri qadar mehsoos hoti ja rahi hai.',
      'Subah ka tera message, teri hansi, tera mere liye itna sochna — ye sab mere liye kisi waqt ke hisaab se kam nahi hone wala. Time ke saath hum aur qareeb, aur comfortable honge… par teri jagah, teri izzat aur teri priority kabhi neeche nahi aayegi. Tu meri aadat nahi, mera sukoon hai — aur sukoon kabhi purana nahi padta.'
    ]
  },
  {
    num: '06',
    question: '“Baad mein main tujhe problem lagne lagi ya meri harkaton se irritate ho kar pareshan ho gaya toh?”',
    answer: [
      'Ye line padh kar sach mein mera dil bhari ho gaya, Mansi… ki tujhe ye tak sochna pada. Ek baat bilkul saaf-saaf apne dil mein utaar le: tu kabhi problem nahi hai, aur na kabhi hogi.',
      'Tera baar-baar puchhna, tera overthink karna, tera darr, tera roothna, tera muh banana aur tere saare nakhre — mujhe inse irritation nahi hoti, kyunki mujhe pata hai in sab ke peeche sirf ek hi sach hai: tu is rishte ko sach mein bacha kar rakhna chahti hai. Jahan poori duniya tujhse thak jaye na, wahan bhi mera dil tujhe aur paas bula raha hoga.'
    ]
  }
];

const feelings = [
  'Ab thoda sukoon mila 🥹',
  'Dil bhar aaya ❤️',
  'Phir bhi nakhre karungi 😤',
  'Call me tonight 📞'
];

export function TopLetterVaultModal({ open, onClose, onUnlock }) {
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
      setError('Pehle secret word likho, Mansi.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (cleaned === TOP_LETTER_CODE.trim().toLowerCase()) {
      setError('');
      setCode('');
      onUnlock();
    } else {
      setError('Ye wo secret word nahi hai… dobara try karo.');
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
            aria-labelledby="top-vault-title"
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

            <p className="eyebrow">
              <Sparkles size={13} /> A QUIET ANSWER
            </p>
            <h3 id="top-vault-title">
              Every question, <em>answered.</em>
            </h3>
            <p className="vault-sub">
              25 December wali raat ke tere har sawal ka sachha jawab yahan chhupa hai. Secret word daal.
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
                <Heart size={15} fill="currentColor" /> Read My Answers
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function TopHiddenLetterSection({ onLock }) {
  const sectionRef = useRef(null);
  const [selectedFeeling, setSelectedFeeling] = useState('');
  const [replyNote, setReplyNote] = useState('');
  const [status, setStatus] = useState('idle');
  const [replyError, setReplyError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = replyNote.trim();
    if (!selectedFeeling && !trimmed) {
      setReplyError('Ek feeling choose kar ya ek chhoti si line likh de.');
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
          _subject: '🥹 Mansi replied to your 25 Dec Answers Letter!',
          _captcha: 'false',
          _template: 'table',
          'Feeling': selectedFeeling || 'Not selected',
          'Her Note': trimmed || '(No text — she only picked her feeling)',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
    } catch {
      setStatus('error');
      setReplyError('Abhi send nahi ho paya — ek baar phir try kar.');
    }
  };

  return (
    <motion.section
      ref={sectionRef}
      id="mansi-answers"
      className="top-hidden-section section-pad"
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="top-hidden-glow" aria-hidden="true" />
      <div className="top-hidden-card">
        <button
          type="button"
          className="top-hidden-lock-chip"
          onClick={onLock}
          aria-label="Lock and hide this letter"
        >
          <LockKeyhole size={13} /> Hide letter
        </button>

        <div className="hidden-seal">
          <Heart size={21} fill="currentColor" />
        </div>

        <p className="eyebrow hidden-eyebrow">25 DEC · HIDDEN JUST FOR MANSI</p>
        <h2>
          Har ek darr ka<br />
          <em>sachha jawab.</em>
        </h2>
        <p className="hidden-subtitle">
          Tune raat ko itna sab dil khol kar poocha… aaj ek bhi sawal bina jawab ke nahi rahega.
        </p>

        <div className="letter-content hidden-letter-content top-letter-body">
          <p className="letter-salutation">Meri Jaan, Mansi…</p>

          <p>
            Mujhe pata hai tu bahut kuch apne dil mein daba kar baithi thi — aur sach kahun toh, mujhe dil se accha laga ki tune chhupane ke bajaye sab mere saamne rakh diya. Jis bharose ke saath tune kaha na ki <em>“kisi aur ki wajah se hum kabhi nahi chhodenge”</em>, wo lafz mere liye kisi bhi cheez se zyada keemti hain.
          </p>

          <p>
            Aaj bas itna chahta hoon ki tu thoda sukoon se, dheere-dheere ye sab padhe — kyunki har ek jawab sirf mere dil se, sirf tere liye likha hai. ❤️
          </p>

          <div className="qa-stack">
            {qaBlocks.map((item) => (
              <div className="qa-block" key={item.num}>
                <div className="qa-head">
                  <span className="qa-num">{item.num}</span>
                  <p className="qa-question">{item.question}</p>
                </div>
                <div className="qa-answer">
                  {item.answer.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="letter-highlight hidden-letter-highlight">
            Mujhse “kabhi galti na karne” ka wada nahi hoga, Mansi… par <strong>har galti ke baad rukne, sudharne, pehla call karne, aur tujhe sabse pehle rakhne ka wada</strong> poori zindagi ka hai. ❤️
          </p>

          <div className="hidden-shayari">
            <p>
              Darr mat aane wale waqt se, main tera haath chhodne wala nahi,<br />
              Gussa ho ya khamoshi, ye saath hum todne wale nahi.<br />
              Chocolate, wo chhoti baatein, pehla call, aur har ek nakhra tera…<br />
              Waqt jitna bhi guzre, main tujhpe mohabbat kam karne wala nahi. ❤️
            </p>
          </div>

          <p className="signature">
            Hamesha sirf tera, <span>Rehan ❤️</span>
          </p>
        </div>

        <div className="hidden-reply-box">
          <p className="eyebrow">TELL ME RIGHT NOW</p>
          <h4>Ab dil <em>halka hua?</em></h4>
          <p className="hidden-reply-sub">
            Ek feeling select kar ya jo bhi mann mein ho likh de — ye seedha sirf mere paas aayega.
          </p>

          {status === 'sent' ? (
            <motion.div
              className="hidden-reply-sent"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 size={22} />
              <p>
                Mil gaya mujhe tera message, Mansi…<br />
                <em>ab bas jaldi se muskurade. ❤️</em>
              </p>
            </motion.div>
          ) : (
            <form className="hidden-reply-form" onSubmit={handleSend}>
              <div className="mood-chips">
                {feelings.map((f) => (
                  <button
                    type="button"
                    key={f}
                    className={`mood-chip ${selectedFeeling === f ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedFeeling((prev) => (prev === f ? '' : f));
                      if (replyError) setReplyError('');
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <textarea
                className="hidden-reply-textarea"
                rows={3}
                maxLength={600}
                value={replyNote}
                onChange={(e) => {
                  setReplyNote(e.target.value);
                  if (replyError) setReplyError('');
                }}
                placeholder="Abhi jo bhi dil mein ho, yahan likh de..."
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
