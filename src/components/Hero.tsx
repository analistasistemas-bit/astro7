import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Logo } from './Logo';

export const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center text-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-4"
                >
                    <Logo className="w-[300px] md:w-[600px] lg:w-[800px] drop-shadow-[0_0_30px_rgba(0,243,255,0.3)]" />
                </motion.div>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="font-tech text-xs md:text-sm text-white/70 mb-12 tracking-[0.2em] md:tracking-[0.4em] uppercase max-w-[50ch] leading-relaxed drop-shadow-lg"
                >
                    Sua festa, nossa dedicação em cada detalhe
                </motion.p>

                <motion.a
                    href="https://wa.me/5500000000000?text=Olá! Gostaria de solicitar um orçamento para meu evento."
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-8 py-4 bg-transparent overflow-hidden border border-neon-cyan transition-all duration-300 hover:border-neon-magenta flex items-center justify-center cursor-pointer"
                >
                    {/* Shutter Effect Background */}
                    <div className="absolute inset-0 w-0 bg-neon-cyan transition-all duration-300 group-hover:w-full mix-blend-difference" />

                    <span className="relative z-10 font-bold uppercase tracking-widest text-neon-cyan group-hover:text-black">
                        Solicite um orçamento
                    </span>
                </motion.a>
            </div>

            {/* HUD corner details */}
            <div className="absolute top-8 left-8 border-l border-t border-neon-cyan/40 w-12 h-12" />
            <div className="absolute bottom-8 right-8 border-r border-b border-neon-magenta/40 w-12 h-12" />

            <a href="#services" className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 animate-bounce hover:text-neon-cyan transition-colors">
                <ChevronDown size={32} />
            </a>
        </section>
    );
};
