import { motion } from 'framer-motion';
import { Cpu, Users, Award } from 'lucide-react';
import aboutImage from '../assets/about-visual.png';

const stats = [
    { label: 'Tecnologia', value: 'MODERNA', icon: Cpu },
    { label: 'Compromisso', value: 'TOTAL', icon: Award },
    { label: 'Atendimento', value: 'DIRETO', icon: Users },
];

export const About = () => {
    return (
        <section id="about" className="py-24 px-4 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Visual Side */}
                <div className="lg:col-span-7 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative aspect-video bg-hud-gray/20 border border-white/5 overflow-hidden group shadow-[0_0_50px_rgba(0,243,255,0.1)]"
                    >
                        {/* Real Futuristic Image */}
                        <img
                            src={aboutImage}
                            alt="Astro7 Event Technology"
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-neon-magenta/20 mix-blend-overlay" />

                        {/* Subtle Technical Frame (Less distracting) */}
                        <div className="absolute inset-4 border border-white/10 pointer-events-none">
                            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-neon-cyan" />
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-neon-magenta" />
                        </div>

                        <div className="absolute bottom-4 right-4 font-tech text-[10px] text-white/40 uppercase tracking-widest">
                            ASTRO7 // QUALIDADE
                        </div>
                    </motion.div>

                    {/* Floating Stats Block */}
                    <div className="absolute -bottom-12 md:-bottom-10 left-4 right-4 md:left-auto md:right-10 flex justify-center md:justify-end gap-2 md:gap-4 z-20">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + (i * 0.2) }}
                                className="flex-1 md:flex-none md:min-w-[140px] bg-astro-black/90 border border-neon-cyan/30 p-3 md:p-6 backdrop-blur-xl shadow-2xl flex flex-col items-center md:items-start"
                            >
                                <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-neon-cyan mb-2" />
                                <div className="font-display text-[10px] md:text-xl font-bold text-center md:text-left">{stat.value}</div>
                                <div className="text-[8px] md:text-[10px] font-tech text-white/40 uppercase tracking-widest text-center md:text-left">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Text Side */}
                <div className="lg:col-span-5 pt-20 lg:pt-0">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <h2 className="font-display font-bold mb-8 uppercase tracking-tighter">
                            A <span className="text-white">Astro</span>
                            <span className="text-neon-magenta text-glow-magenta">7</span>
                        </h2>

                        <p className="text-white/80 text-lg leading-relaxed mb-6 font-light text-justify-clean">
                            Somos uma empresa jovem e apaixonada por transformar eventos locais em momentos especiais. Nosso foco não é o tamanho do evento, mas a <span className="text-neon-cyan font-semibold">dedicação em cada detalhe</span> para superar suas expectativas.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-1 h-12 bg-neon-cyan shrink-0" />
                                <div>
                                    <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">Flexibilidade Total</h4>
                                    <p className="text-white/50 text-sm text-justify-clean">Nos adaptamos ao seu estilo e orçamento, oferecendo soluções personalizadas para que sua festa seja exatamente como você sonhou.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-1 h-12 bg-neon-magenta shrink-0" />
                                <div>
                                    <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">Compromisso e Agilidade</h4>
                                    <p className="text-white/50 text-sm text-justify-clean">Garantimos rapidez na montagem e pontualidade absoluta. Com a Astro7, você foca na festa e nós cuidamos de toda a energia.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};
