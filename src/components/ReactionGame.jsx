import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Trophy, AlertTriangle } from 'lucide-react';

/**
 * F1 "Launch Control" Reflex Module
 * Simulates an F1 5-light start sequence with reaction time tracking
 */
export default function ReactionGame({ stealthMode }) {
    const [gameState, setGameState] = useState('idle'); // idle, countdown, ready, go, result, jumpstart
    const [lights, setLights] = useState([false, false, false, false, false]);
    const [reactionTime, setReactionTime] = useState(null);
    const [bestTime, setBestTime] = useState(() => {
        const saved = localStorage.getItem('aditya-racing-best-time');
        return saved ? parseInt(saved) : null;
    });
    const [message, setMessage] = useState('');

    const goTimeRef = useRef(null);
    const timeoutRef = useRef(null);
    const lightTimeoutRefs = useRef([]);

    // Cleanup timeouts on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            lightTimeoutRefs.current.forEach(t => clearTimeout(t));
        };
    }, []);

    const resetGame = useCallback(() => {
        setLights([false, false, false, false, false]);
        setReactionTime(null);
        setMessage('');
        setGameState('idle');
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        lightTimeoutRefs.current.forEach(t => clearTimeout(t));
    }, []);

    const startSequence = useCallback(() => {
        resetGame();
        setGameState('countdown');
        setMessage('WATCH THE LIGHTS');

        // Light up each light with F1 timing (1 second intervals)
        const lightTimes = [1000, 2000, 3000, 4000, 5000];

        lightTimeoutRefs.current = lightTimes.map((time, index) =>
            setTimeout(() => {
                setLights(prev => {
                    const newLights = [...prev];
                    newLights[index] = true;
                    return newLights;
                });
            }, time)
        );

        // Random delay after all lights (1-4 seconds) then lights out
        const randomDelay = 5000 + Math.random() * 3000 + 1000;

        timeoutRef.current = setTimeout(() => {
            setLights([false, false, false, false, false]);
            setGameState('go');
            setMessage('GO!');
            goTimeRef.current = performance.now();
        }, randomDelay);
    }, [resetGame]);

    const handleClick = useCallback(() => {
        if (gameState === 'idle') {
            startSequence();
            return;
        }

        if (gameState === 'countdown') {
            // Jump start!
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            lightTimeoutRefs.current.forEach(t => clearTimeout(t));
            setGameState('jumpstart');
            setMessage('JUMP START!');
            setLights([false, false, false, false, false]);
            return;
        }

        if (gameState === 'go') {
            const reaction = Math.round(performance.now() - goTimeRef.current);
            setReactionTime(reaction);
            setGameState('result');

            // Check for new best time
            if (!bestTime || reaction < bestTime) {
                setBestTime(reaction);
                localStorage.setItem('aditya-racing-best-time', reaction.toString());
                setMessage('NEW RECORD!');
            } else {
                setMessage(getReactionMessage(reaction));
            }
        }
    }, [gameState, startSequence, bestTime]);

    return (
        <motion.div
            className={`glass-subtle rounded-2xl p-6 w-full max-w-sm transition-stealth ${stealthMode ? 'opacity-90' : 'opacity-100'
                }`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Zap size={18} className="text-signal-500" />
                    <span className="text-xs font-bold tracking-widest text-racing-gray">
                        LAUNCH CONTROL
                    </span>
                </div>
                {bestTime && (
                    <div className="flex items-center gap-2">
                        <Trophy size={14} className="text-yellow-500" />
                        <span className="text-xs font-mono text-yellow-500">
                            {bestTime}ms
                        </span>
                    </div>
                )}
            </div>

            {/* F1 Lights */}
            <div className="flex justify-center gap-3 mb-6">
                {lights.map((isOn, index) => (
                    <motion.div
                        key={index}
                        className={`f1-light ${isOn ? 'on' : ''} ${gameState === 'go' ? 'go' : ''}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                        }}
                        transition={{ delay: index * 0.1 }}
                    />
                ))}
            </div>

            {/* Message Display */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={message}
                    className="h-16 flex flex-col items-center justify-center mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    {gameState === 'result' && reactionTime !== null ? (
                        <>
                            <span className="text-4xl font-black text-shear text-racing-white">
                                {reactionTime}<span className="text-lg text-racing-gray ml-1">ms</span>
                            </span>
                            <span className={`text-xs font-bold tracking-wider mt-1 ${message === 'NEW RECORD!' ? 'text-yellow-500' : 'text-racing-gray'
                                }`}>
                                {message}
                            </span>
                        </>
                    ) : gameState === 'jumpstart' ? (
                        <div className="flex items-center gap-2 text-signal-500">
                            <AlertTriangle size={20} />
                            <span className="text-sm font-bold tracking-wider">{message}</span>
                        </div>
                    ) : gameState === 'go' ? (
                        <span className="text-3xl font-black text-telemetry-500 text-shear animate-pulse">
                            {message}
                        </span>
                    ) : (
                        <span className="text-sm font-medium text-racing-gray tracking-wider">
                            {message || 'Test your reflexes'}
                        </span>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Action Button */}
            <motion.button
                className="btn-racing w-full"
                onClick={handleClick}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={gameState === 'countdown' && lights.some(l => l) && !lights.every(l => l)}
            >
                {gameState === 'idle' && 'START SEQUENCE'}
                {gameState === 'countdown' && 'WAITING...'}
                {gameState === 'go' && 'CLICK NOW!'}
                {(gameState === 'result' || gameState === 'jumpstart') && 'TRY AGAIN'}
            </motion.button>

            {/* Instructions */}
            <p className="text-[10px] text-racing-gray/60 text-center mt-4 tracking-wide">
                Wait for all 5 lights, then react when they go out
            </p>
        </motion.div>
    );
}

/**
 * Get descriptive message based on reaction time
 */
function getReactionMessage(time) {
    if (time < 150) return 'INCREDIBLE!';
    if (time < 200) return 'LIGHTNING FAST!';
    if (time < 250) return 'GREAT REFLEXES!';
    if (time < 300) return 'GOOD START!';
    if (time < 400) return 'DECENT';
    return 'KEEP PRACTICING';
}
