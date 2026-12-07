import { motion } from 'framer-motion';
import { Music, Speaker, Grid3X3, Sun, Construction } from 'lucide-react';

const services = [
    {
        title: 'DJ',
        icon: Music,
        description: 'Sets exclusivos com tecnologia de mixagem de ponta para elevar o ritmo do seu evento.',
        color: 'neon-cyan',
    },
    {
        title: 'Som',
        icon: Speaker,
        description: 'Engenharia acústica de alta fidelidade para uma cobertura sonora impecável em qualquer ambiente.',
        color: 'neon-magenta',
    },
    {
        title: 'Pista de LED',
        icon: Grid3X3,
        description: 'Painéis ultra-responsivos que transformam a pista em um espetáculo visual imersivo.',
        color: 'laser-green',
    },
    {
        title: 'Iluminação',
        icon: Sun,
        description: 'Design de luz inteligente sincronizado com a batida para criar atmosferas inesquecíveis.',
        color: 'neon-cyan',
    },
    {
        title: 'Estrutura',
        icon: Construction,
        description: 'Montagens robustas e tecnológicas que garantem segurança e estética futurista.',
        color: 'neon-magenta',
    },
];

export const Services = () => {
    return (
        <section id="services" className="py-24 px-4 bg-astro-black/50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mb-16 border-l-4 border-neon-cyan pl-6"
                >
                    <h2 className="font-display font-bold uppercase tracking-tighter">
                        Nossas <span className="text-neon-cyan">Soluções</span>
                    </h2>
                    <p className="text-white/40 font-tech mt-2 uppercase tracking-widest text-sm">
                        Qualidade técnica e compromisso para o seu evento
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group relative cursor-pointer"
                        >
                            {/* Card Container */}
                            <div className="relative h-full bg-hud-gray/50 border border-neon-cyan/30 lg:bg-hud-gray/30 lg:border-white/10 p-8 transition-all duration-500 lg:group-hover:border-neon-cyan/50 lg:group-hover:bg-hud-gray/50">
                                {/* Glow Effect */}
                                <div className="absolute inset-0 opacity-10 lg:opacity-0 lg:group-hover:opacity-10 dark:bg-neon-cyan transition-opacity duration-500 blur-2xl" />

                                <service.icon
                                    className={`w-12 h-12 mb-6 transition-all duration-500 scale-110 lg:scale-100 lg:group-hover:scale-110 mb-6 ${service.color === 'neon-cyan' ? 'text-neon-cyan' :
                                        service.color === 'neon-magenta' ? 'text-neon-magenta' :
                                            'text-laser-green'
                                        } lg:text-white lg:group-hover:text-${service.color}`}
                                    strokeWidth={1.5}
                                />

                                <h3 className="font-display font-bold mb-4 uppercase tracking-tighter text-neon-cyan lg:text-white lg:group-hover:text-neon-cyan transition-colors break-words lg:text-lg">
                                    {service.title}
                                </h3>

                                <p className="text-white/60 text-sm leading-relaxed mb-8 text-justify-clean">
                                    {service.description}
                                </p>

                            </div>

                            {/* Hover Line Animation */}
                            <div className="absolute bottom-0 left-0 h-1 bg-neon-cyan transition-all duration-500 w-full shadow-[0_0_10px_#00f3ff] lg:w-0 lg:group-hover:w-full" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decorative Text */}
            <div className="absolute -bottom-10 -right-20 text-[15vw] font-black text-white/[0.02] pointer-events-none select-none uppercase tracking-tighter">
                ASTRO_FORCE
            </div>
        </section>
    );
};
