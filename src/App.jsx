import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Flag, Twitter, Instagram, Github, Mail, Zap, Lightbulb, LightbulbOff } from 'lucide-react';

// --- Assets ---
const USER_LOGO_PATH = "/logo.png";

// --- Components ---

// Floating Lights Toggle Button (replaces navbar)
const LightsToggle = ({ lightsOn, toggleLights }) => (
  <motion.button
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    onClick={toggleLights}
    className={`fixed top-6 right-6 z-50 px-6 py-2.5 rounded-full border-2 flex items-center gap-3 cursor-pointer transition-all duration-300 font-mono text-xs tracking-widest uppercase
      ${lightsOn
        ? 'border-red-500 text-red-500 bg-red-500/10 hover:bg-red-500/20 backdrop-blur-sm'
        : 'border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm'
      }`}
  >
    {lightsOn ? <Lightbulb size={16} /> : <LightbulbOff size={16} />}
    <span className="font-bold">{lightsOn ? 'LIGHTS ON' : 'STEALTH'}</span>
  </motion.button>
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


// --- Main Hero Section ---

const Hero = ({ lightsOn }) => {
  return (
    <div className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 pt-24 pb-20">

      {/* Main Text with Faded Logo Background - CENTERED */}
      <motion.div
        className="relative mb-32 md:mb-48 lg:mb-56"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Faded Logo Behind Text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: lightsOn ? 0.15 : 0.05,
            scale: 1
          }}
          transition={{ duration: 1.2 }}
        >
          <img
            src={USER_LOGO_PATH}
            alt=""
            className="w-[80vw] md:w-[60vw] max-w-[800px] h-auto object-contain filter blur-[2px]"
            style={{
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)'
            }}
          />
        </motion.div>

        {/* Main Text with Animation */}
        <motion.h1
          className={`relative text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none font-black italic tracking-tighter select-none text-center uppercase
            ${lightsOn
              ? 'text-white'
              : 'text-neutral-700'
            }`}
          style={{
            textShadow: lightsOn
              ? '0 0 60px rgba(255,255,255,0.3), 0 0 120px rgba(255,255,255,0.1)'
              : 'none'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Animated glow pulse */}
          <motion.span
            className="relative inline-block"
            animate={{
              opacity: lightsOn ? [0.9, 1, 0.9] : 0.5
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            In Development
          </motion.span>
        </motion.h1>

        {/* Stealth Outline */}
        {!lightsOn && (
          <h1
            className="absolute inset-0 text-[12vw] md:text-[10vw] lg:text-[8vw] leading-none font-black italic tracking-tighter text-transparent select-none pointer-events-none text-center uppercase"
            style={{ WebkitTextStroke: '1px #333' }}
          >
            In Development
          </h1>
        )}

        {/* Animated underline accent */}
        <motion.div
          className="flex justify-center mt-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            className={`h-1 w-32 md:w-48 rounded-full ${lightsOn ? 'bg-gradient-to-r from-transparent via-red-600 to-transparent' : 'bg-neutral-800'}`}
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* Coming Soon + Socials - Left aligned */}
      <motion.div
        className="w-full max-w-6xl text-center md:text-left"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <motion.h2
          className={`text-3xl md:text-5xl font-bold italic mb-4 transition-colors duration-700 ${lightsOn ? 'text-white' : 'text-neutral-700'}`}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Coming <span className="text-red-600">Soon</span>.
        </motion.h2>
        <p className={`text-base md:text-lg leading-relaxed mb-8 max-w-md transition-colors duration-700 ${lightsOn ? 'text-neutral-400' : 'text-neutral-800'}`}>
          Something awesome is brewing. Stay tuned for a next-level experience.
        </p>

        {/* Social Links */}
        <div className={`flex gap-4 justify-center md:justify-start transition-opacity duration-700 ${lightsOn ? 'opacity-100' : 'opacity-30'}`}>
          <SocialLink icon={<Twitter />} href="#" />
          <SocialLink icon={<Github />} href="#" />
          <SocialLink icon={<Mail />} href="#" />
        </div>
      </motion.div>
    </div>
  );
};

// --- Helpers ---

const SocialLink = ({ icon, href }) => (
  <motion.a
    href={href}
    className="p-3 rounded-full border border-neutral-700 text-neutral-400 hover:text-white hover:border-red-500 hover:bg-red-500/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
    whileHover={{ scale: 1.15, y: -3 }}
    whileTap={{ scale: 0.95 }}
  >
    {React.cloneElement(icon, { size: 20 })}
  </motion.a>
);

const TickerContent = () => (
  <motion.div
    className="flex items-center gap-12 px-6"
    animate={{ x: "-100%" }}
    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
  >
    {['LAUNCHING 2026', 'IN DEVELOPMENT', 'PREMIUM DESIGN', 'REACT POWERED', 'STAY TUNED', 'HIGH PERFORMANCE'].map((text, i) => (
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
      <LightsToggle lightsOn={lightsOn} toggleLights={() => setLightsOn(!lightsOn)} />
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
