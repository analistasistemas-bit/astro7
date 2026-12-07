import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/5 bg-astro-black">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Copyright - Left Block */}
                <div className="flex flex-col items-center md:items-start gap-1">
                    <div className="font-display font-black text-lg text-white tracking-widest uppercase">
                        ASTRO<span className="text-neon-cyan">7</span>
                    </div>
                    <div className="flex flex-col items-center md:items-start text-white/40 font-tech uppercase tracking-[0.2em] leading-relaxed">
                        <span className="text-[10px]">© 2026 ASTRO7 EVENTOS</span>
                        <span className="text-[10px] opacity-80">SOM | LUZ | IMAGEM</span>
                    </div>
                </div>

                {/* System Status - Center Component */}
                <div className="flex flex-col items-center gap-4 order-first xl:order-none w-full xl:w-auto pb-8 xl:pb-0 border-b xl:border-none border-white/5">
                    <div className="flex items-center gap-4 md:gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] font-tech text-white/50 uppercase tracking-[0.2em]">Core_Status</span>
                            <span className="text-[10px] font-tech text-neon-cyan uppercase tracking-widest drop-shadow-[0_0_8px_rgba(0,243,255,0.3)]">[ STABLE ]</span>
                        </div>

                        {/* Audio Spectrum Simulation */}
                        <div className="flex items-end gap-[2px] h-8 w-16 md:w-24 px-2 border-x border-white/10">
                            {[0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 0.4, 0.6, 0.3, 0.7].map((h, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ height: [`${h * 100}%`, `${(1 - h) * 100}%`, `${h * 100}%`] }}
                                    transition={{ duration: 1 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-[1px] md:w-[2px] bg-neon-cyan/60"
                                />
                            ))}
                        </div>

                        <div className="flex flex-col items-start">
                            <span className="text-[8px] font-tech text-white/50 uppercase tracking-[0.2em]">Event_Sync</span>
                            <span className="text-[10px] font-tech text-neon-magenta uppercase tracking-widest drop-shadow-[0_0_8px_rgba(255,0,255,0.3)]">[ ONLINE ]</span>
                        </div>
                    </div>

                    <div className="text-[9px] font-tech text-white/50 uppercase tracking-[0.2em] md:tracking-[0.4em] animate-pulse text-center">
                        ASTRO7 // SIGNAL_STRENGTH: 100%
                    </div>
                </div>

                {/* Social Media - Right */}
                <div className="flex gap-4">
                    {[
                        { Icon: Instagram, color: '#E4405F', href: 'https://instagram.com/astro7eventos' },
                        { Icon: Facebook, color: '#1877F2', href: 'https://facebook.com/astro7eventos' },
                        { Icon: Youtube, color: '#FF0000', href: 'https://youtube.com/@astro7eventos' }
                    ].map((social, i) => (
                        <motion.a
                            key={i}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3, color: '#00f3ff', borderColor: 'rgba(0,243,255,0.3)' }}
                            style={{
                                '--mobile-color': social.color
                            } as React.CSSProperties}
                            className="text-[var(--mobile-color)] md:text-white/40 border border-white/10 md:border-white/10 p-2 transition-all duration-300"
                        >
                            <social.Icon size={18} />
                        </motion.a>
                    ))}
                </div>
            </div>
        </footer>
    );
};
