import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import ReactionGame from './ReactionGame';

/**
 * Hero Section with Kinetic Typography
 * Features massive fluid-scaling text and integrated reaction game
 */
export default function Hero({ stealthMode }) {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-12">
            <div className="max-w-7xl w-full mx-auto">
                <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 lg:gap-8">

                    {/* Left: Typography Block */}
                    <motion.div
                        className="flex-1 text-center lg:text-left"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* Pre-title */}
                        <motion.div
                            className="flex items-center justify-center lg:justify-start gap-3 mb-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="h-px w-8 bg-signal-500" />
                            <span className="text-xs font-bold tracking-[0.3em] text-racing-gray">
                                COMING SOON
                            </span>
                            <div className="h-px w-8 bg-signal-500" />
                        </motion.div>

                        {/* Main Title - Kinetic Typography */}
                        <motion.h1
                            className="relative"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            <span
                                className={`block text-[14vw] lg:text-[12vw] xl:text-[10vw] font-black leading-[0.85] text-shear transition-stealth ${stealthMode ? 'text-stroke' : 'text-racing-white'
                                    }`}
                                data-text="ADITYA"
                            >
                                ADITYA
                            </span>
                            <span
                                className={`block text-[14vw] lg:text-[12vw] xl:text-[10vw] font-black leading-[0.85] text-shear transition-stealth ${stealthMode ? 'text-stroke-thin text-racing-white/30' : 'text-stroke'
                                    }`}
                            >
                                RACING
                            </span>
                        </motion.h1>

                        {/* Tagline */}
                        <motion.p
                            className="mt-6 text-lg md:text-xl text-racing-gray max-w-md mx-auto lg:mx-0"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            We don't just build websites; we build{' '}
                            <span className="text-signal-500 font-semibold">engines</span> for digital growth.
                        </motion.p>

                        {/* CTA Group */}
                        <motion.div
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <motion.button
                                className="btn-racing flex items-center gap-2"
                                whileHover={{ scale: 1.02, gap: '12px' }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span>NOTIFY ME</span>
                                <ArrowRight size={16} />
                            </motion.button>

                            {/* Social Links */}
                            <div className="flex items-center gap-3">
                                <SocialLink href="#" icon={Github} label="GitHub" />
                                <SocialLink href="#" icon={Linkedin} label="LinkedIn" />
                                <SocialLink href="#" icon={Mail} label="Email" />
                            </div>
                        </motion.div>

                        {/* Stats Row */}
                        <motion.div
                            className="flex items-center justify-center lg:justify-start gap-8 mt-12"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            <Stat value="2025" label="LAUNCH YEAR" />
                            <div className="w-px h-10 bg-racing-white/10" />
                            <Stat value="∞" label="POTENTIAL" />
                            <div className="w-px h-10 bg-racing-white/10 hidden sm:block" />
                            <Stat value="001" label="VERSION" className="hidden sm:block" />
                        </motion.div>
                    </motion.div>

                    {/* Right: Reaction Game */}
                    <div className="flex-shrink-0 w-full lg:w-auto">
                        <ReactionGame stealthMode={stealthMode} />
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.2 }}
            >
                <span className="text-[10px] tracking-widest text-racing-gray">SCROLL</span>
                <motion.div
                    className="w-px h-8 bg-gradient-to-b from-racing-white/50 to-transparent"
                    animate={{ scaleY: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            </motion.div>
        </section>
    );
}

/**
 * Social link button component
 */
function SocialLink({ href, icon: Icon, label }) {
    return (
        <motion.a
            href={href}
            aria-label={label}
            className="p-3 rounded-xl bg-carbon-700/50 border border-racing-white/10 text-racing-gray hover:text-racing-white hover:border-signal-500/50 transition-all duration-300"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
        >
            <Icon size={18} />
        </motion.a>
    );
}

/**
 * Stat display component
 */
function Stat({ value, label, className = '' }) {
    return (
        <div className={`flex flex-col ${className}`}>
            <span className="text-2xl font-black text-shear text-racing-white">{value}</span>
            <span className="text-[10px] tracking-widest text-racing-gray">{label}</span>
        </div>
    );
}
