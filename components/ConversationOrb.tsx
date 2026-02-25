import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type OrbStatus = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';

interface ConversationOrbProps {
    status: OrbStatus;
    onClick: () => void;
    analyser: AnalyserNode | null;
}

const drawCircularSpectrum = (canvasCtx: CanvasRenderingContext2D, analyser: AnalyserNode, width: number, height: number) => {
    analyser.fftSize = 512;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;
    const barCount = 64;
    const barWidth = (Math.PI * 2) / barCount;

    canvasCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < barCount; i++) {
        const value = dataArray[Math.floor(i * bufferLength / barCount)];
        const barHeight = (value / 255) * radius * 0.8;
        const angle = (i * barWidth) - Math.PI / 2;
        
        const x1 = centerX + Math.cos(angle) * radius;
        const y1 = centerY + Math.sin(angle) * radius;
        const x2 = centerX + Math.cos(angle) * (radius + barHeight);
        const y2 = centerY + Math.sin(angle) * (radius + barHeight);

        // Create gradient for each bar
        const gradient = canvasCtx.createLinearGradient(x1, y1, x2, y2);
        const hue = (i / barCount) * 360;
        gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, 0.8)`);
        gradient.addColorStop(1, `hsla(${hue + 60}, 80%, 70%, 1)`);
        
        canvasCtx.strokeStyle = gradient;
        canvasCtx.lineWidth = 3;
        canvasCtx.lineCap = 'round';
        canvasCtx.beginPath();
        canvasCtx.moveTo(x1, y1);
        canvasCtx.lineTo(x2, y2);
        canvasCtx.stroke();
    }

    // Draw center circle
    canvasCtx.beginPath();
    canvasCtx.arc(centerX, centerY, radius * 0.3, 0, Math.PI * 2);
    const centerGradient = canvasCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 0.3);
    centerGradient.addColorStop(0, 'rgba(124, 58, 237, 0.8)');
    centerGradient.addColorStop(1, 'rgba(79, 70, 229, 0.4)');
    canvasCtx.fillStyle = centerGradient;
    canvasCtx.fill();
};

export const ConversationOrb: React.FC<ConversationOrbProps> = ({ status, onClick, analyser }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameId = useRef<number | null>(null);
    const [audioLevel, setAudioLevel] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if ((status === 'listening' || status === 'speaking') && canvas && analyser) {
            const canvasCtx = canvas.getContext('2d');
            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            
            const animate = () => {
                drawCircularSpectrum(canvasCtx!, analyser, canvas.width, canvas.height);
                
                // Calculate average audio level for particle effects
                analyser.getByteFrequencyData(dataArray);
                const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
                setAudioLevel(average / 255);
                
                animationFrameId.current = requestAnimationFrame(animate);
            };
            animate();
        }
        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, [status, analyser]);


    const renderContent = () => {
        switch (status) {
            case 'connecting':
                return (
                    <motion.svg 
                        className="w-10 h-10 sm:w-12 sm:h-12 text-white" 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </motion.svg>
                );
            case 'speaking':
                return (
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                        <canvas ref={canvasRef} width="200" height="200" className="w-full h-full"></canvas>
                        {/* Speaking indicator */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                            <motion.div 
                                className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            />
                        </motion.div>
                    </div>
                );
            case 'listening':
                return (
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                        <canvas ref={canvasRef} width="200" height="200" className="w-full h-full"></canvas>
                        {/* Audio level indicator */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600"
                            animate={{ scale: 1 + audioLevel * 0.5 }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>
                );
            case 'error':
                return (
                    <motion.div 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                    >
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </motion.div>
                );
            default: // idle
                return (
                    <motion.div 
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full shadow-inner"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                );
        }
    };
    
    return (
        <div className="relative flex flex-col items-center">
            {/* Outer pulsing rings */}
            {(status === 'listening' || status === 'speaking') && (
                <>
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
                            style={{
                                borderColor: status === 'listening' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(59, 130, 246, 0.3)'
                            }}
                            animate={{
                                width: [150, 200 + i * 40],
                                height: [150, 200 + i * 40],
                                opacity: [0.6, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.4,
                                ease: "easeOut"
                            }}
                        />
                    ))}
                </>
            )}
            
            {/* Floating particles */}
            {(status === 'listening' || status === 'speaking') && [...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                        background: `linear-gradient(45deg, ${status === 'listening' ? '#a855f7, #ec4899' : '#3b82f6, #06b6d4'})`,
                        left: '50%',
                        top: '50%',
                    }}
                    animate={{
                        x: [0, (Math.cos(i * 30 * Math.PI / 180) * 80)],
                        y: [0, (Math.sin(i * 30 * Math.PI / 180) * 80)],
                        opacity: [0, 0.8, 0],
                        scale: [0, 1, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.1,
                        ease: "easeOut"
                    }}
                />
            ))}
            
            <motion.button
                onClick={onClick}
                className="relative rounded-full bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-4 border-gray-700/50 flex items-center justify-center transition-all duration-300 hover:border-brand-primary shadow-2xl group overflow-hidden"
                style={{
                    width: status === 'listening' || status === 'speaking' ? '240px' : '100px',
                    height: status === 'listening' || status === 'speaking' ? '240px' : '100px',
                }}
                aria-label={status === 'idle' ? 'Start Session' : 'Stop Session'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
                {/* Animated background gradient */}
                <motion.div
                    className="absolute inset-0 opacity-30"
                    style={{
                        background: status === 'listening' 
                            ? 'radial-gradient(circle, rgba(168, 85, 247, 0.4), transparent)'
                            : status === 'speaking'
                            ? 'radial-gradient(circle, rgba(59, 130, 246, 0.4), transparent)'
                            : 'radial-gradient(circle, rgba(107, 114, 128, 0.2), transparent)'
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Glow effect */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={status === 'listening' || status === 'speaking' ? {
                        boxShadow: [
                            status === 'listening' ? '0 0 40px rgba(168, 85, 247, 0.4)' : '0 0 40px rgba(59, 130, 246, 0.4)',
                            status === 'listening' ? '0 0 80px rgba(168, 85, 247, 0.8)' : '0 0 80px rgba(59, 130, 246, 0.8)',
                            status === 'listening' ? '0 0 40px rgba(168, 85, 237, 0.4)' : '0 0 40px rgba(59, 130, 246, 0.4)'
                        ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                />
                
                {renderContent()}
            </motion.button>
            
            {/* Status label */}
            <motion.div 
                className="mt-4 px-4 py-2 rounded-full glass border border-gray-700/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <span className={`text-sm font-semibold ${
                    status === 'listening' ? 'text-purple-400' :
                    status === 'speaking' ? 'text-blue-400' :
                    status === 'connecting' ? 'text-yellow-400' :
                    status === 'error' ? 'text-red-400' :
                    'text-gray-400'
                }`}>
                    {status === 'listening' ? '🎤 Listening...' :
                     status === 'speaking' ? '🗣️ Speaking...' :
                     status === 'connecting' ? '⏳ Connecting...' :
                     status === 'error' ? '❌ Error' :
                     'Click to start'}
                </span>
            </motion.div>
        </div>
    );
};