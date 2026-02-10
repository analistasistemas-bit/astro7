import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Soluções', href: '#services' },
    { name: 'Eventos', href: '#portfolio' },
    { name: 'Sobre', href: '#about' },
    { name: 'Contato', href: '#contact' }
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-[150] transition-all duration-500 ${isScrolled ? 'py-4 bg-astro-black/80 backdrop-blur-lg border-b border-white/5' : 'py-8 bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 pl-12 md:pl-6 flex justify-between items-center">
                {/* Brand Name - Text Only */}
                <a href="#home" className="relative group flex flex-col items-start leading-none">
                    <span className="font-display font-black text-xl text-white tracking-tighter uppercase group-hover:text-neon-cyan transition-colors">
                        ASTRO<span className="text-neon-cyan">7</span>
                    </span>
                    <span className="font-tech text-[8px] text-white/40 uppercase tracking-[0.2em] mt-1 group-hover:text-white/60 transition-colors">
                        SOM | LUZ | IMAGEM
                    </span>
                    <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-cyan transition-all duration-500 group-hover:w-full" />
                </a>

                {/* Desktop Menu - Centered */}
                <div className="hidden lg:flex items-center gap-10 flex-1 justify-center">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="font-tech text-xs font-bold text-white/90 uppercase tracking-[0.2em] hover:text-neon-cyan hover:text-glow-cyan transition-all duration-300 relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-neon-cyan rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_#00f3ff]" />
                        </a>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <div className="lg:hidden flex items-center">
                    <button
                        className="p-2 text-white/60 hover:text-neon-cyan transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-astro-black/95 backdrop-blur-2xl border-b border-white/5 py-8 lg:hidden"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-tech text-xs text-white/60 uppercase tracking-[0.4em] hover:text-neon-cyan transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
