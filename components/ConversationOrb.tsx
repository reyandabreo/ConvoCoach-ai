import React, { useRef, useEffect } from 'react';

type OrbStatus = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';

interface ConversationOrbProps {
    status: OrbStatus;
    onClick: () => void;
    analyser: AnalyserNode | null;
}

const drawWaveform = (canvasCtx: CanvasRenderingContext2D, analyser: AnalyserNode, width: number, height: number) => {
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteTimeDomainData(dataArray);

    canvasCtx.clearRect(0, 0, width, height);
    canvasCtx.lineWidth = 2;
    canvasCtx.strokeStyle = 'rgb(124, 58, 237)'; // brand-secondary
    canvasCtx.beginPath();

    const sliceWidth = width * 1.0 / bufferLength;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = v * height / 2;

        if (i === 0) {
            canvasCtx.moveTo(x, y);
        } else {
            canvasCtx.lineTo(x, y);
        }
        x += sliceWidth;
    }

    canvasCtx.lineTo(width, height / 2);
    canvasCtx.stroke();
};

export const ConversationOrb: React.FC<ConversationOrbProps> = ({ status, onClick, analyser }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // Fix: Initialize useRef with null. The hook expects an initial value.
    const animationFrameId = useRef<number | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (status === 'listening' && canvas && analyser) {
            const canvasCtx = canvas.getContext('2d');
            const animate = () => {
                drawWaveform(canvasCtx!, analyser, canvas.width, canvas.height);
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
                    <svg className="animate-spin w-10 h-10 sm:w-12 sm:h-12 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                );
            case 'speaking':
                 return <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-full animate-pulse"></div>;
            case 'listening':
                return <canvas ref={canvasRef} width="100" height="50" className="w-20 sm:w-24 h-10 sm:h-12"></canvas>;
            case 'error':
                 return <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 rounded-full"></div>;
            default: // idle
                 return <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-600 rounded-full"></div>;
        }
    };
    
    return (
        <button
            onClick={onClick}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center transition-all duration-300 hover:border-brand-primary"
            aria-label="Stop Session"
        >
            {renderContent()}
        </button>
    );
};