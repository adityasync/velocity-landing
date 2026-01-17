import { motion } from 'framer-motion';

/**
 * Kinetic perspective grid background
 * Creates 3D depth with CSS perspective transforms
 * Fades into horizon for "traveling forward" effect
 */
export default function Background({ stealthMode }) {
    return (
        <>
            {/* Gradient Overlay */}
            <div
                className={`fixed inset-0 bg-gradient-to-b from-carbon-900 via-carbon-900/90 to-carbon-800 transition-stealth ${stealthMode ? 'opacity-100' : 'opacity-95'
                    }`}
            />

            {/* Animated Perspective Grid */}
            <motion.div
                className={`perspective-grid ${stealthMode ? 'stealth' : ''}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: stealthMode ? 0.2 : 1 }}
                transition={{ duration: 0.5 }}
            />

            {/* Radial Glow Effect */}
            <div
                className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full transition-stealth ${stealthMode
                        ? 'bg-signal-500/5 blur-[150px]'
                        : 'bg-signal-500/10 blur-[120px]'
                    }`}
            />

            {/* Vertical Accent Lines */}
            <div className={`fixed left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-racing-white/5 to-transparent transition-stealth ${stealthMode ? 'opacity-20' : 'opacity-100'
                }`} />
            <div className={`fixed right-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-racing-white/5 to-transparent transition-stealth ${stealthMode ? 'opacity-20' : 'opacity-100'
                }`} />

            {/* Noise Texture Overlay */}
            <div
                className="fixed inset-0 opacity-[0.015] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />
        </>
    );
}
