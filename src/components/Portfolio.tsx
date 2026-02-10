import { motion } from 'framer-motion';
import portfolio1 from '../assets/portfolio-1.png';
import portfolio2 from '../assets/portfolio-2.png';
import aboutVisual from '../assets/about-visual.png';

const portfolioItems = [
    {
        id: 1,
        title: 'High-Energy Party',
        category: 'Eventos Sociais',
        image: portfolio1,
        size: 'large'
    },
    {
        id: 2,
        title: 'Casamento Premium',
        category: 'Casamentos',
        image: portfolio2,
        size: 'tall'
    },
    {
        id: 3,
        title: 'Produção Corporativa',
        category: 'Corporativo',
        image: aboutVisual, // Placeholder
        size: 'small'
    },
    {
        id: 4,
        title: 'Festa de 15 Anos',
        category: 'Eventos Sociais',
        image: portfolio1, // Placeholder
        size: 'small'
    }
];

export const Portfolio = () => {
    return (
        <section id="portfolio" className="py-24 px-4 bg-astro-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-r-4 border-neon-magenta pr-6 text-right"
                >
                    <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
                        Nossos <span className="text-neon-magenta">Eventos</span>
                    </h2>
                    <p className="text-white/40 font-tech mt-2 uppercase tracking-widest text-sm">
                        A energia que transformamos em realidade
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                    {portfolioItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative overflow-hidden bg-hud-gray/20 border border-white/5 
                                ${item.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                                ${item.size === 'tall' ? 'md:row-span-2' : ''}
                            `}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-70 lg:opacity-50 lg:group-hover:opacity-80 lg:group-hover:scale-105 transition-all duration-700"
                            />

                            {/* Overlay HUD Details */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-astro-black via-astro-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500">
                                <div className="text-[10px] font-tech text-neon-magenta mb-2 uppercase tracking-widest">
                                    {item.category}
                                </div>
                                <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">
                                    {item.title}
                                </h3>

                                {/* HUD Frame */}
                                <div className="absolute inset-4 border border-white/10 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-magenta" />
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-magenta" />
                                </div>
                            </div>

                            {/* Scanning Line Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-magenta/5 to-transparent h-[50%] w-full -translate-y-full group-hover:animate-scan pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
