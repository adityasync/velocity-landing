import { motion } from 'framer-motion';
import { Power, Radio, Gauge } from 'lucide-react';

/**
 * Glassmorphic HUD Navigation
 * Features Stealth Mode toggle and status indicators
 */
export default function Navbar({ stealthMode, setStealthMode }) {
    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
                    {/* Logo / Brand */}
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-3 h-3 rounded-full bg-signal-500 animate-pulse" />
                            <div className="absolute inset-0 w-3 h-3 rounded-full bg-signal-500 blur-sm" />
                        </div>
                        <span className="font-bold text-lg tracking-wider text-shear">
                            ADITYA<span className="text-signal-500">.</span>
                        </span>
                    </div>

                    {/* Center Status */}
                    <div className="hidden md:flex items-center gap-6">
                        <StatusIndicator
                            label="SYSTEM"
                            status={stealthMode ? 'STEALTH' : 'ONLINE'}
                            isActive={!stealthMode}
                        />
                        <div className="w-px h-6 bg-racing-white/10" />
                        <StatusIndicator
                            label="MODE"
                            status={stealthMode ? 'LIGHTS OFF' : 'LIGHTS ON'}
                            isActive={!stealthMode}
                        />
                    </div>

                    {/* Stealth Toggle */}
                    <div className="flex items-center gap-4">
                        <motion.button
                            onClick={() => setStealthMode(!stealthMode)}
                            className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 ${stealthMode
                                    ? 'bg-signal-500/20 border border-signal-500/50'
                                    : 'bg-telemetry-500/20 border border-telemetry-500/50'
                                }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Power
                                size={18}
                                className={stealthMode ? 'text-signal-500' : 'text-telemetry-500'}
                            />
                            <span className="text-sm font-semibold tracking-wider hidden sm:inline">
                                {stealthMode ? 'STEALTH' : 'ONLINE'}
                            </span>
                            <div className={`status-dot ${stealthMode ? 'status-stealth' : 'status-online'}`} />
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}

/**
 * Status indicator component
 */
function StatusIndicator({ label, status, isActive }) {
    return (
        <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
                <span className="text-[10px] text-racing-gray tracking-widest">{label}</span>
                <span className={`text-xs font-bold tracking-wider ${isActive ? 'text-telemetry-500' : 'text-signal-500'
                    }`}>
                    {status}
                </span>
            </div>
            {label === 'SYSTEM' ? (
                <Radio size={16} className={isActive ? 'text-telemetry-500' : 'text-signal-500'} />
            ) : (
                <Gauge size={16} className={isActive ? 'text-telemetry-500' : 'text-signal-500'} />
            )}
        </div>
    );
}
