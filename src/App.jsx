import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles, OrbitControls } from '@react-three/drei';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Heart, Volume2, VolumeX, Sparkles as SparkleIcon, LockKeyhole, ArrowDown, Mail, Play, Pause } from 'lucide-react';
import * as THREE from 'three';
import herPhoto from './assets/her-photo.jpg';
import { VaultModal, HiddenLetterSection } from './HiddenLetter';
import { OpenWhenSection } from './OpenWhenEnvelopes';
import { ScratchCardSection } from './ScratchCard';
import { SiteLock } from './SiteLock';
import { StarlightPortraitSection } from './StarlightPortrait';
import { StoryPortraitSection } from './StoryPortrait';
import { TopLetterVaultModal, TopHiddenLetterSection } from './TopHiddenLetter';

function HeartModel() {
  const group = useRef();
  const shape = React.useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.35);
    s.bezierCurveTo(0, 0.35, -0.1, 0.7, -0.48, 0.7);
    s.bezierCurveTo(-1.02, 0.7, -1.08, 0.02, -0.53, -0.38);
    s.lineTo(0, -0.86);
    s.lineTo(0.53, -0.38);
    s.bezierCurveTo(1.08, 0.02, 1.02, 0.7, 0.48, 0.7);
    s.bezierCurveTo(0.1, 0.7, 0, 0.35, 0, 0.35);
    return s;
  }, []);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.24;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.55) * 0.12;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
    }
  });
  return (
    <group ref={group} scale={1.05}>
      <Float speed={1.6} rotationIntensity={0.16} floatIntensity={0.35}>
        <mesh>
          <extrudeGeometry args={[shape, { depth: 0.28, bevelEnabled: true, bevelSegments: 8, steps: 2, bevelSize: 0.08, bevelThickness: 0.08 }]} />
          <meshPhysicalMaterial color="#ff4f91" metalness={0.28} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} emissive="#6f103c" emissiveIntensity={0.42} />
        </mesh>
      </Float>
      <pointLight color="#ff6ca9" intensity={5} distance={5} />
    </group>
  );
}

function Scene() {
  return <div className="scene">
    <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.7]}>
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 4, 5]} intensity={2.3} color="#ffe0ed" />
      <pointLight position={[-3, -2, 2]} intensity={2} color="#8d4dff" />
      <Suspense fallback={null}>
        <Stars radius={70} depth={45} count={1800} factor={3} saturation={0.4} fade speed={0.6} />
        <Sparkles count={85} scale={7} size={2.2} speed={0.28} color="#ffc0d9" />
        <HeartModel />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
  </div>;
}

const reasons = [
  ['Your smile', 'It has a way of making an ordinary day feel beautiful.'],
  ['Your presence', 'Even quiet moments feel special when you are around.'],
  ['Your heart', 'The kindness and care you show make you one of a kind.'],
  ['The little things', 'The tiny details about you are the ones I treasure most.']
];

function App() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('site_unlocked') === 'true');
  const [entered, setEntered] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [secret, setSecret] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [hiddenUnlocked, setHiddenUnlocked] = useState(false);
  const [topVaultOpen, setTopVaultOpen] = useState(false);
  const [topLetterUnlocked, setTopLetterUnlocked] = useState(false);
  const [heartPulse, setHeartPulse] = useState(0);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef(null);
  const topTapCountRef = useRef(0);
  const topTapTimerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    if (sessionStorage.getItem('site_visit_notified')) return;
    sessionStorage.setItem('site_visit_notified', 'true');

    fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: '❤️ Alert: Someone opened your Romantic Website!',
        _captcha: 'false',
        _template: 'table',
        'Status': 'Someone just opened your website!',
        'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        'Device': /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Mobile Phone 📱' : 'Laptop / Desktop 💻',
        'Screen Size': `${window.innerWidth} x ${window.innerHeight}`,
        'Website URL': window.location.href
      })
    }).catch((err) => console.log('Visitor alert error:', err));
  }, []);

  const handleToggleLetter = () => {
    if (!letterOpen && !sessionStorage.getItem('letter_read_notified')) {
      sessionStorage.setItem('letter_read_notified', 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '💌 Special Alert: She opened your Letter!',
          _captcha: 'false',
          _template: 'table',
          'Status': 'She clicked "Open your letter" and is reading it right now! ❤️',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch((err) => console.log('Letter alert error:', err));
    }
    setLetterOpen(!letterOpen);
  };

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      if (topTapTimerRef.current) clearTimeout(topTapTimerRef.current);
    };
  }, []);

  const handleTopTriggerTap = () => {
    if (topTapTimerRef.current) clearTimeout(topTapTimerRef.current);
    topTapCountRef.current += 1;

    if (topTapCountRef.current >= 5) {
      topTapCountRef.current = 0;
      if (topLetterUnlocked) {
        document.getElementById('mansi-answers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        setTopVaultOpen(true);
      }
      return;
    }

    topTapTimerRef.current = setTimeout(() => {
      topTapCountRef.current = 0;
    }, 3500);
  };

  const handleUnlockTopLetter = () => {
    setTopVaultOpen(false);
    setTopLetterUnlocked(true);
    if (!sessionStorage.getItem('top_letter_notified')) {
      sessionStorage.setItem('top_letter_notified', 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '🥹 Special Alert: Mansi unlocked your 25 Dec Answers Letter!',
          _captcha: 'false',
          _template: 'table',
          'Status': 'Mansi tapped the top secret trigger, entered the word, and is reading your answers right now! ❤️',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(() => {});
    }
  };

  const handleHeartTap = () => {
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapCountRef.current += 1;
    setHeartPulse((p) => p + 1);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      if (hiddenUnlocked) {
        document.getElementById('hidden-letter')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        setVaultOpen(true);
      }
      return;
    }

    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 3500);
  };

  const handleUnlockHiddenLetter = () => {
    setVaultOpen(false);
    setHiddenUnlocked(true);
    if (!sessionStorage.getItem('hidden_letter_notified')) {
      sessionStorage.setItem('hidden_letter_notified', 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '🔐 Secret Alert: She unlocked the Hidden Letter!',
          _captcha: 'false',
          _template: 'table',
          'Status': 'She found the hidden heart trigger, entered the secret word, and is reading the hidden letter right now! ❤️',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch((err) => console.log('Hidden letter alert error:', err));
    }
  };

  const handleUnlockSite = () => {
    setUnlocked(true);
    if (!sessionStorage.getItem('site_unlocked_notified')) {
      sessionStorage.setItem('site_unlocked_notified', 'true');
      fetch('https://formsubmit.co/ajax/rehankhan92933@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: '🔓 Website Unlocked: She entered the password!',
          _captcha: 'false',
          _template: 'table',
          'Status': 'Someone entered the correct password and entered your website! ❤️',
          'Time (IST)': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        })
      }).catch(() => {});
    }
  };

  if (!unlocked) {
    return (
      <AnimatePresence mode="wait">
        <SiteLock key="site-lock" onUnlock={handleUnlockSite} />
      </AnimatePresence>
    );
  }

  return <main>
    <motion.div className="scroll-progress" style={{ width: progress }} />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <button className="sound-button" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music">
      {musicOn ? <Volume2 size={17}/> : <VolumeX size={17}/>} <span>{musicOn ? 'Music on' : 'Music off'}</span>
    </button>

    <section className="hero" id="home">
      <Scene />
      <div className="hero-shade" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
        <p className="eyebrow hidden-trigger" onClick={handleTopTriggerTap}><SparkleIcon size={14}/> A LITTLE UNIVERSE, JUST FOR YOU</p>
        <h1>You are my<br/><em>first priority.</em></h1>
        <p className="hero-sub">Out of all the people, places and possibilities in this world,<br className="desktop"/> you will always have a special place in my heart.</p>
        <button className="primary-button" onClick={() => setEntered(true)}>
          <Heart size={16} fill="currentColor"/> {entered ? 'You are already here' : 'Enter our little world'}
        </button>
        <div className="scroll-cue"><ArrowDown size={15}/> SCROLL TO FEEL THE LOVE</div>
      </motion.div>
      <div className="hero-bottom"><span>MADE WITH LOVE</span><span>01 — 05</span></div>
    </section>

    <AnimatePresence>
      {entered && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
        <Heart size={16} fill="currentColor"/> You make this little universe brighter.
        <button onClick={() => setEntered(false)}>×</button>
      </motion.div>}
    </AnimatePresence>

    <AnimatePresence>
      {topLetterUnlocked && (
        <TopHiddenLetterSection onLock={() => setTopLetterUnlocked(false)} />
      )}
    </AnimatePresence>

    <TopLetterVaultModal
      open={topVaultOpen}
      onClose={() => setTopVaultOpen(false)}
      onUnlock={handleUnlockTopLetter}
    />

    <section className="intro section-pad">
      <p className="eyebrow">A NOTE FROM MY HEART</p>
      <h2>Some people are special.<br/><em>You are my favourite kind of special.</em></h2>
      <p className="body-copy">I may not always find the perfect words, but I hope you never doubt this: you matter to me. Your happiness matters, your dreams matter, and the little things that make you who you are — they all matter.</p>
      <div className="orbit-word"><span>YOU</span><Heart fill="currentColor" size={18}/><span>MATTER</span></div>
    </section>

    <section className="reasons section-pad">
      <div className="section-heading">
        <p className="eyebrow">THE LITTLE THINGS</p>
        <h2>Reasons you are <em>irreplaceable.</em></h2>
        <p>It's never just one thing. It's a thousand little things.</p>
      </div>
      <div className="reason-grid">
        {reasons.map((r, i) => <motion.article className="reason-card" key={r[0]} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}>
          <span className="card-number">0{i+1}</span><div className="mini-heart"><Heart size={19} fill="currentColor"/></div>
          <h3>{r[0]}</h3><p>{r[1]}</p>
        </motion.article>)}
      </div>
    </section>

    <section className="promise section-pad">
      <div className="promise-glow" />
      <p className="eyebrow">A PROMISE, NOT JUST A SENTENCE</p>
      <h2>I will choose kindness,<br/>honesty and <em>you.</em></h2>
      <div className="promise-list">
        <p><span>01</span> I will listen, even when the words are hard to find.</p>
        <p><span>02</span> I will celebrate your wins and support your dreams.</p>
        <p><span>03</span> I will respect your space, your choices and your feelings.</p>
        <p><span>04</span> I will keep showing up with care, not just promises.</p>
      </div>
    </section>

    <section className="triangle-section section-pad">
      <p className="eyebrow"><SparkleIcon size={14}/> OUR SPECIAL GEOMETRY</p>
      <h2>The Only <em>Love Triangle</em><br/>I Believe In.</h2>
      <p className="body-copy">
        Duniya kehti hai love triangle mein uljhan hoti hai... par hamare is triangle mein har rasta sirf aur sirf tum tak pahunchta hai.
      </p>

      <div className="triangle-container">
        {/* Top Node of Triangle */}
        <div className="triangle-top">
          <motion.article 
            className="triangle-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="triangle-photo-wrap">
              <span className="triangle-badge">CORNER 01</span>
              <img 
                src={herPhoto} 
                alt="TUM — My Whole World" 
                className="her-featured-photo"
                loading="eager"
              />
            </div>
            <div className="triangle-card-info">
              <h3><Heart size={18} fill="#ff4f91" color="#ff4f91"/> TUM (Meri Sabse Pyaari)</h3>
              <p className="triangle-card-sub">The Center Of My Universe</p>
              <p>Duniya ke hazaron chehron mein sirf ek yehi muskaan hai jo meri rooh ko sukoon deti hai. Jahan se mera har din shuru hota hai aur meri har khushi mukammal hoti hai.</p>
            </div>
          </motion.article>
        </div>

        {/* Bottom Two Nodes of Triangle */}
        <div className="triangle-bottom">
          <motion.article 
            className="triangle-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="triangle-photo-wrap">
              <span className="triangle-badge">CORNER 02</span>
              <img 
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80" 
                alt="Tumhari Khushi" 
                loading="lazy"
              />
            </div>
            <div className="triangle-card-info">
              <h3><SparkleIcon size={18} color="#ff9cbd"/> TUMHARI KHUSHI</h3>
              <p className="triangle-card-sub">My Daily Mission</p>
              <p>Tumhara ek baar muskurana mere poore din ka sukoon hai. Meri koshish sirf itni hai ki halat chahe jaise bhi hon, is chehre se hansi kabhi kam na ho.</p>
            </div>
          </motion.article>

          <motion.article 
            className="triangle-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="triangle-photo-wrap">
              <span className="triangle-badge">CORNER 03</span>
              <img 
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80" 
                alt="Meri First Priority" 
                loading="lazy"
              />
            </div>
            <div className="triangle-card-info">
              <h3><Heart size={18} fill="#ff7fab" color="#ff7fab"/> MERI PRIORITY</h3>
              <p className="triangle-card-sub">An Unbroken Promise</p>
              <p>Priority wo nahi jo fursat milne par yaad aaye... Priority wo hoti hai jiske liye hazaron mashroofiyat mein se sabse pehle waqt nikala jaye.</p>
            </div>
          </motion.article>
        </div>
      </div>

      <motion.div 
        className="triangle-quote-box"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <p>
          "Log kehte hain love triangle uljha hua hota hai... par hamare ishq mein koi teesra insaan nahi hai.<br/>
          Isme bas <strong>Tum</strong> ho, <strong>Tumhari muskaan</strong> hai, aur tumhe har pal apni <strong>First Priority</strong> banane ka mera dil se wada hai."
        </p>
        <span className="triangle-quote-author">✦ Hamesha sirf tumhare liye — Rehan ❤️ ✦</span>
      </motion.div>
    </section>

    <StarlightPortraitSection />

    <StoryPortraitSection />

    <section className="letter-section section-pad">
      <div className="letter-card">
        <div className="letter-icon"><Mail size={23}/></div>
        <p className="eyebrow">A REPLY FROM MY HEART</p>
        <h2>A special letter<br/><em>just for you.</em></h2>
        <p>Tune pucha tha na... yahan hai tumhare har ek sawal ka sachha jawab.</p>
        <button className="primary-button" onClick={handleToggleLetter}><Mail size={16}/> {letterOpen ? 'Close the letter' : 'Open your letter'}</button>
        <AnimatePresence>
          {letterOpen && <motion.div className="letter-content" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease: 'easeInOut' }}>
            <p className="letter-salutation">Meri Jaan,</p>
            <p>Tune pucha tha na ke <em>"itna kaafi hai ya aur bataun?"</em>... Sach kahun toh jab maine tera ye message padha na, mere chehre par ek aisi smile thi jo lafzon mein bayan nahi ho sakti. Itna kaafi nahi tha... yeh toh itna pyaara aur sachha tha ki isne mere dil ke har ek kone ko chhu liya.</p>
            <p>Tune likha ke subah uthte hi pehla khayal mera aata hai, pehla message mujhe karti hai taaki tera din achha shuru ho... Par kya tujhe pata hai? Meri har subah tab tak adhoori lagti hai jab tak meri screen par tera naam na chamak jaye. Tera wo pehla text mere liye sirf ek message nahi, mere pure din ki sabse khoobsurat shuruat aur sukoon hota hai.</p>
            <p>Aur jab tune likha na ke log kehte hain <em>"kisi par apna mood depend mat karo"</em>, par tera mood mujhpar depend hone laga hai... Main tujhe ek baat bohot dil se kehna chahta hoon. Duniya ke niyam duniya walon ke liye honge, par hamare darmiyan koi aisi deewar nahi hai. Agar tera mood mujhpar depend karta hai na, toh yeh meri sabse badi zimmedari hai ki main teri aankhon mein kabhi udaasi na aane doon.</p>
            <p>Us din jab main gussa tha aur shaam tak call nahi kiya tha, aur tune likha ke tera poora din kharab guzra... mujhe sach me bohot bura laga ye jaan kar. Us din ke liye I am truly sorry. Mera koi bhi gussa kabhi bhi tere sukoon aur teri smile se bada nahi ho sakta.</p>
            <p>Diwali wale din jab tu akeli thi... meri jaan, chahe Diwali ho, Eid ho, koi tyohar ho ya koi aam sa din, chahe raat ke teen hi kyu na baje hon—tujhe mujhse baat karne ke liye kabhi sochna nahi padega. Tu kabhi akeli nahi hai. Tera mujhpar poora haq hai, bina kisi jhijhak ke.</p>
            <p>Jab tune kaha ki kuch bhi situation ho, tera pehla thought hota hai <em>"isko batati hoon"</em>, kyunki main sab theek kar deta hoon... yeh sunkar dil ko jo sukoon milta hai na, wo main shabdon mein bayan nahi kar sakta. Main wada karta hoon, halat chahe jaise bhi hon, jab tak main hoon tujhe kisi cheez se ghabrane ki zaroorat nahi hai. Hum milkar har mushkil theek kar lenge.</p>
            <p>Aur jab tu bahar hoti hai, net nahi hota, tab bhi tere zehen mein yahi rehta hai... Sach bataun? Mere saath bhi har pal yahi hota hai. Jab tu busy hoti hai ya baat nahi hoti, toh mera phone baar-baar check karna, bas yahi sochte rehna ki meri jaan theek toh hai na, usne khana khaya ya nahi... Tu sirf mere khayalon mein nahi rehti, tu meri har ek aadat mein shamil ho chuki hai.</p>
            <p>Raat ko sone se pehle tujhse baat karna... sach me din bhar ki saari thakan aur pareshaniyon ka ek akela sukoon hai. Teri aawaz sun kar hi lagta hai ki haan, ab din poora hua.</p>
            <p>Toh suno... agar tune pucha tha na ki <em>"kitna yaad karti hoon, din bhar, raat bhar, kab kaise kyu?"</em> — toh mera jawab sirf itna hai ki mera har pal, meri har dua, aur meri har khushi sirf aur sirf tujhse shuru hoti hai aur tujhpe hi aakar theherti hai.</p>
            <p className="letter-highlight">Tu meri pehli, aakhiri aur sabse pyaari priority thi, hai, aur hamesha rahegi. ❤️</p>
            <p className="signature">Hamesha sirf tera, <span>Rehan ❤️</span></p>
          </motion.div>}
        </AnimatePresence>
      </div>
    </section>

    <OpenWhenSection />

    <ScratchCardSection />

    <section className="finale section-pad">
      <motion.div
        key={heartPulse}
        className="hidden-trigger"
        onClick={handleHeartTap}
        animate={heartPulse > 0 ? { scale: [1, 1.26, 1] } : undefined}
        transition={{ duration: 0.28 }}
      >
        <div className="final-heart"><Heart size={34} fill="currentColor"/></div>
      </motion.div>
      <p className="eyebrow">AND IF YOU REMEMBER JUST ONE THING...</p>
      <h2>You are important.<br/><em>You are appreciated.<br/>You are my first priority.</em></h2>
      <button className="secret-button" onClick={() => setSecret(!secret)}><LockKeyhole size={15}/> {secret ? 'Hide the secret' : 'A tiny secret'}</button>
      <AnimatePresence>{secret && <motion.p className="secret-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>No matter how many stars fill the sky, none of them shine quite like you. ✨</motion.p>}</AnimatePresence>
      <p className="ending">Made with love, just for you <Heart size={13} fill="currentColor"/></p>
    </section>

    <AnimatePresence>
      {hiddenUnlocked && (
        <HiddenLetterSection onLock={() => setHiddenUnlocked(false)} />
      )}
    </AnimatePresence>

    <VaultModal
      open={vaultOpen}
      onClose={() => setVaultOpen(false)}
      onUnlock={handleUnlockHiddenLetter}
    />
    <footer><span>© A LITTLE UNIVERSE OF LOVE</span><span>BE KIND. LOVE DEEPLY. ✦</span></footer>
  </main>;
}

export default App;