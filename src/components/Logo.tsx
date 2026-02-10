import React from 'react';

interface LogoProps {
    className?: string;
    showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-32", showTagline = true }) => {
    return (
        <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
            {/* SVG Background Layer - Cinematic Graphics */}
            <svg
                viewBox="0 0 400 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                shapeRendering="geometricPrecision"
            >
                <defs>
                    {/* Ring Gradient */}
                    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00f3ff" />
                        <stop offset="50%" stopColor="#ff00ff" />
                        <stop offset="100%" stopColor="#00f3ff" />
                    </linearGradient>

                    {/* Wave Gradients */}
                    <linearGradient id="waveCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f3ff" stopOpacity="0" />
                        <stop offset="50%" stopColor="#00f3ff" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="waveMagenta" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff00ff" stopOpacity="0" />
                        <stop offset="50%" stopColor="#ff00ff" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#ff00ff" stopOpacity="0" />
                    </linearGradient>

                    {/* Glow Filter */}
                    <filter id="hyperGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>

                    <filter id="textGlow">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Background Particle Field */}
                {[...Array(60)].map((_, i) => (
                    <circle
                        key={i}
                        cx={Math.random() * 400}
                        cy={Math.random() * 200}
                        r={Math.random() * 0.7}
                        fill="white"
                        fillOpacity={Math.random() * 0.5}
                    >
                        <animate attributeName="opacity" values="0.1;0.8;0.1" dur={`${3 + Math.random() * 5}s`} repeatCount="Infinity" />
                    </circle>
                ))}

                {/* Oscillatory Sound Waves (Sine-like paths) */}
                <g filter="url(#hyperGlow)">
                    {/* Background Waves */}
                    <path
                        d="M50 100 Q 125 40, 200 100 T 350 100"
                        stroke="url(#waveCyan)"
                        strokeWidth="1.5"
                        fill="none"
                        className="opacity-40"
                    >
                        <animate attributeName="d" values="M50 100 Q 125 40, 200 100 T 350 100; M50 100 Q 125 160, 200 100 T 350 100; M50 100 Q 125 40, 200 100 T 350 100" dur="4s" repeatCount="Infinity" />
                    </path>
                    <path
                        d="M50 100 Q 125 140, 200 100 T 350 100"
                        stroke="url(#waveMagenta)"
                        strokeWidth="1"
                        fill="none"
                        className="opacity-30"
                    >
                        <animate attributeName="d" values="M50 100 Q 125 140, 200 100 T 350 100; M50 100 Q 125 60, 200 100 T 350 100; M50 100 Q 125 140, 200 100 T 350 100" dur="5s" repeatCount="Infinity" />
                    </path>

                    {/* Main Sharp Waves */}
                    <path
                        d="M80 100 C 120 20, 180 180, 200 100 S 280 20, 320 100"
                        stroke="white"
                        strokeWidth="0.5"
                        strokeOpacity="0.4"
                        fill="none"
                    >
                        <animate attributeName="d" values="M80 100 C 120 20, 180 180, 200 100 S 280 20, 320 100; M80 100 C 120 180, 180 20, 200 100 S 280 180, 320 100; M80 100 C 120 20, 180 180, 200 100 S 280 20, 320 100" dur="3s" repeatCount="Infinity" />
                    </path>
                </g>

                {/* Intense Neon Ring */}
                <circle
                    cx="200"
                    cy="100"
                    r="95"
                    stroke="url(#ringGrad)"
                    strokeWidth="3"
                    className="opacity-90"
                    filter="url(#hyperGlow)"
                />
                <circle
                    cx="200"
                    cy="100"
                    r="95"
                    stroke="white"
                    strokeWidth="0.5"
                    strokeOpacity="0.5"
                />
            </svg>

            {/* HTML Overlay Content - Metallic Chrome Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                {/* Brand with Chrome/Metallic Effect */}
                <div
                    className="font-display font-black text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-white tracking-[-0.02em] uppercase leading-none flex items-center drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    style={{
                        background: 'linear-gradient(to bottom, #ffffff 40%, #a0a0a0 50%, #ffffff 60%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 0 20px rgba(0,243,255,0.4))'
                    }}
                >
                    ASTRO<span
                        style={{
                            WebkitTextFillColor: '#00f3ff',
                            textShadow: '0 0 30px rgba(0,243,255,0.8), 0 0 60px rgba(0,243,255,0.4)'
                        }}
                    >7</span>
                </div>

                {/* Professional Tagline */}
                {showTagline && (
                    <div className="font-tech text-white/90 font-bold uppercase whitespace-nowrap mt-1 md:mt-2 tracking-[0.2em] md:tracking-[0.6em]"
                        style={{
                            fontSize: 'clamp(7px, 1.2vw, 10px)',
                            textShadow: '0 0 10px rgba(255,255,255,0.4)',
                            transform: 'translateY(-10%)'
                        }}
                    >
                        SOM | LUZ | IMAGEM
                    </div>
                )}
            </div>
        </div>
    );
};
