import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Flag, Twitter, Instagram, Github, Mail, Zap, Lightbulb, LightbulbOff } from 'lucide-react';

// --- Assets ---
const USER_LOGO_PATH = "/logo.png";

// --- Components ---

const Navbar = ({ lightsOn, toggleLights }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-5 md:px-10 md:py-6">
    {/* Left: Logo */}
    <div className="flex items-center gap-4">
      <div className="relative group">
        <div className="absolute -inset-2 bg-red-600/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
        <div className="h-8 md:h-10 flex items-center relative">
          <img
            src={USER_LOGO_PATH}
            alt="Aditya Racing Logo"
            className="h-full w-auto object-contain"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          {/* Fallback */}
          <div style={{ display: 'none' }} className="items-center gap-2 font-black italic text-xl tracking-tighter uppercase text-white">
            <Flag className="w-5 h-5 text-red-500" />
            <span>Aditya</span>
          </div>
        </div>
      </div>
    </div>

    {/* Center: LIGHTS Toggle Button - NOW VISIBLE */}
    <motion.button
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      onClick={toggleLights}
      className={`px-6 py-2.5 rounded-full border-2 flex items-center gap-3 cursor-pointer transition-all duration-300 font-mono text-xs tracking-widest uppercase
        ${lightsOn
          ? 'border-red-500 text-red-500 bg-red-500/10 hover:bg-red-500/20'
          : 'border-white/30 text-white bg-white/10 hover:bg-white/20'
        }`}
    >
      {lightsOn ? <Lightbulb size={16} /> : <LightbulbOff size={16} />}
      <span className="font-bold">{lightsOn ? 'LIGHTS ON' : 'STEALTH'}</span>
    </motion.button>

    {/* Right: Status */}
    <div className="hidden md:flex items-center gap-3 text-[10px] font-mono tracking-widest text-neutral-400">
      <div className={`w-2 h-2 rounded-full ${lightsOn ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500'}`} />
      <span>{lightsOn ? 'ONLINE' : 'STEALTH'}</span>
    </div>
  </nav>
);

const Background = ({ lightsOn }) => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-neutral-950">
    <motion.div
      className="absolute inset-0"
      animate={{ opacity: lightsOn ? 1 : 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* Perspective Grid Floor */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          perspective: '1000px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2.5)',
          transformOrigin: 'top center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
      </div>

      {/* Speed Lines */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-0.5 bg-white h-full"
            style={{ left: `${20 + i * 15}%` }}
            animate={{
              y: ['-100%', '100%'],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 1.5 + Math.random(),
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-red-600/10 blur-[150px] rounded-full" />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-neutral-950 to-transparent" />
    </motion.div>
  </div>
);

// --- Game Logic: F1 Style Reaction Timer ---

const ReactionGame = ({ lightsOn }) => {
  const [gameState, setGameState] = useState('idle');
  const [lights, setLights] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(null);
  const [bestTime, setBestTime] = useState(null);
  const timeoutRef = useRef(null);

  const startGame = () => {
    if (gameState === 'waiting' || gameState === 'ready') return;

    setGameState('waiting');
    setLights(0);
    setReactionTime(null);

    let currentLight = 0;
    const lightInterval = setInterval(() => {
      currentLight++;
      setLights(currentLight);
      if (currentLight === 5) {
        clearInterval(lightInterval);
        setGameState('ready');

        const randomDelay = 1000 + Math.random() * 3000;
        timeoutRef.current = setTimeout(() => {
          setLights(0);
          setStartTime(Date.now());
          setGameState('go');
        }, randomDelay);
      }
    }, 1000);

    return () => clearInterval(lightInterval);
  };

  const handleClick = () => {
    if (gameState === 'waiting' || gameState === 'ready') {
      clearTimeout(timeoutRef.current);
      setGameState('false-start');
      setLights(0);
    } else if (gameState === 'go') {
      const end = Date.now();
      const time = end - startTime;
      setReactionTime(time);
      if (!bestTime || time < bestTime) setBestTime(time);
      setGameState('finished');
    } else {
      startGame();
    }
  };

  useEffect(() => {
    if (gameState === 'idle') setLights(0);
  }, [gameState]);

  return (
    <motion.div
      animate={{ opacity: lightsOn ? 1 : 0.5, filter: lightsOn ? 'blur(0px)' : 'grayscale(100%)' }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm mx-auto bg-neutral-900/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white/60 text-xs font-mono tracking-widest uppercase">Launch Control</h3>
        {bestTime && <span className="text-yellow-500 text-xs font-mono">BEST: {bestTime}MS</span>}
      </div>

      {/* Lights Container */}
      <div className="bg-black p-4 rounded-xl border border-neutral-800 flex justify-between gap-2 mb-6 shadow-inner">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex-1 aspect-square rounded-full bg-neutral-900 relative overflow-hidden">
            <motion.div
              className={`absolute inset-0 rounded-full ${lights >= i ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.8)]' : 'bg-neutral-800'}`}
              initial={false}
              animate={{ opacity: lights >= i ? 1 : 0.2 }}
            />
          </div>
        ))}
      </div>

      {/* Interactive Area */}
      <button
        onClick={handleClick}
        className={`w-full h-28 rounded-xl flex flex-col items-center justify-center transition-all duration-200 border-2
          ${gameState === 'idle' ? 'border-white/20 hover:bg-white/5 text-white' : ''}
          ${gameState === 'waiting' || gameState === 'ready' ? 'border-red-500/30 bg-red-950/20 text-red-500' : ''}
          ${gameState === 'go' ? 'border-green-500 bg-green-500 text-black scale-[1.02]' : ''}
          ${gameState === 'finished' ? 'border-white/20 bg-neutral-800 text-white' : ''}
          ${gameState === 'false-start' ? 'border-red-500 bg-red-500 text-white' : ''}
        `}
      >
        <span className="text-xl font-black italic uppercase tracking-tighter">
          {gameState === 'idle' && "Start Engine"}
          {(gameState === 'waiting' || gameState === 'ready') && "Wait for lights out..."}
          {gameState === 'go' && "LAUNCH!"}
          {gameState === 'finished' && `${reactionTime}ms`}
          {gameState === 'false-start' && "JUMP START!"}
        </span>

        {gameState === 'finished' && <span className="text-xs mt-2 opacity-60 font-mono">Click to race again</span>}
        {gameState === 'false-start' && <span className="text-xs mt-2 opacity-80 font-mono">Too early! Click to reset</span>}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500 font-mono">
        <Zap className="w-3 h-3" />
        <span>REFLEX TEST MODULE</span>
      </div>
    </motion.div>
  );
};

// --- Main Hero Section ---

const Hero = ({ lightsOn }) => {
  return (
    <div className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 pt-24 pb-20">

      {/* Main Name - CENTERED */}
      <motion.div
        className="relative mb-16 md:mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className={`text-[18vw] md:text-[14vw] leading-none font-black italic tracking-tighter text-transparent bg-clip-text select-none transition-all duration-1000 text-center
            ${lightsOn
              ? 'bg-gradient-to-b from-white via-white to-neutral-500'
              : 'bg-gradient-to-b from-neutral-700 to-neutral-900'
            }`}
        >
          ADITYA
        </h1>

        {/* Stealth Outline */}
        {!lightsOn && (
          <h1
            className="absolute inset-0 text-[18vw] md:text-[14vw] leading-none font-black italic tracking-tighter text-transparent select-none pointer-events-none text-center"
            style={{ WebkitTextStroke: '1px #333' }}
          >
            ADITYA
          </h1>
        )}
      </motion.div>

      {/* Two Column Layout: Left (Text + Socials) | Right (Game) - Same Line */}
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* LEFT COLUMN: Coming Soon + Socials */}
        <motion.div
          className="order-2 md:order-1 text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h2 className={`text-3xl md:text-5xl font-bold italic mb-4 transition-colors duration-700 ${lightsOn ? 'text-white' : 'text-neutral-700'}`}>
            Coming <span className="text-red-600">Soon</span>.
          </h2>
          <p className={`text-base md:text-lg leading-relaxed mb-8 max-w-md transition-colors duration-700 ${lightsOn ? 'text-neutral-400' : 'text-neutral-800'}`}>
            We are fine-tuning the engine. A premium digital experience is currently on the assembly line.
          </p>

          {/* Social Links */}
          <div className={`flex gap-4 justify-center md:justify-start transition-opacity duration-700 ${lightsOn ? 'opacity-100' : 'opacity-30'}`}>
            <SocialLink icon={<Twitter />} href="#" />
            <SocialLink icon={<Instagram />} href="#" />
            <SocialLink icon={<Github />} href="#" />
            <SocialLink icon={<Mail />} href="#" />
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Launch Control Game */}
        <motion.div
          className="order-1 md:order-2 w-full flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <ReactionGame lightsOn={lightsOn} />
        </motion.div>

      </div>
    </div>
  );
};

// --- Helpers ---

const SocialLink = ({ icon, href }) => (
  <a
    href={href}
    className="p-3 rounded-full border border-neutral-700 text-neutral-400 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
  >
    {React.cloneElement(icon, { size: 20 })}
  </a>
);

const TickerContent = () => (
  <motion.div
    className="flex items-center gap-12 px-6"
    animate={{ x: "-100%" }}
    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
  >
    {['LAUNCHING 2026', 'VANCT DOMAIN', 'PREMIUM DESIGN', 'REACT POWERED', 'ADITYA PORTFOLIO', 'HIGH PERFORMANCE'].map((text, i) => (
      <div key={i} className="flex items-center gap-4 text-xs font-mono text-neutral-500 tracking-widest uppercase">
        <span>{text}</span>
        <div className="w-1 h-1 bg-red-600 rounded-full" />
      </div>
    ))}
  </motion.div>
);

const App = () => {
  const [lightsOn, setLightsOn] = useState(true);

  return (
    <div className={`min-h-[100dvh] font-sans selection:bg-red-500/30 text-white overflow-x-hidden relative transition-colors duration-700 ${lightsOn ? 'bg-neutral-950' : 'bg-black'}`}>
      <Background lightsOn={lightsOn} />
      <Navbar lightsOn={lightsOn} toggleLights={() => setLightsOn(!lightsOn)} />
      <Hero lightsOn={lightsOn} />

      {/* Footer Ticker */}
      <div className={`fixed bottom-0 left-0 right-0 border-t backdrop-blur-sm py-3 overflow-hidden transition-colors duration-700 z-50
        ${lightsOn ? 'border-white/5 bg-black/60' : 'border-black bg-black'}`}>
        <div className={`flex whitespace-nowrap transition-opacity duration-700 ${lightsOn ? 'opacity-100' : 'opacity-20'}`}>
          <TickerContent />
          <TickerContent />
          <TickerContent />
          <TickerContent />
        </div>
      </div>
    </div>
  );
};

export default App;
