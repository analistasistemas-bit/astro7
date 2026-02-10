import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Calendar, MapPin, PartyPopper, User, Loader2 } from 'lucide-react';

export const CTA = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Form fields state
    const [formData, setFormData] = useState({
        nome: '',
        tipoEvento: '',
        data: '',
        localidade: '',
        detalhes: ''
    });

    const handleInitialSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) setIsModalOpen(true);
    };

    const handleFullSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formsubmit.co/ajax/analistasistemas@gmail.com", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    email: email,
                    _subject: `Novo Projeto Astro7 - ${formData.tipoEvento} de ${formData.nome}`,
                })
            });

            if (response.ok) {
                setIsSubmitted(true);
                setTimeout(() => {
                    setIsSubmitted(false);
                    setIsModalOpen(false);
                    setEmail('');
                    setFormData({
                        nome: '',
                        tipoEvento: '',
                        data: '',
                        localidade: '',
                        detalhes: ''
                    });
                }, 4000);
            } else {
                alert("Ocorreu um erro ao enviar. Por favor, tente novamente ou nos chame no WhatsApp.");
            }
        } catch (error) {
            console.error("Erro no envio:", error);
            alert("Erro de conexão. Verifique sua internet.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-4 bg-gradient-to-t from-hud-gray/20 to-transparent relative">
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-12 border border-neon-cyan/20 glass-hud relative overflow-hidden"
                >
                    {/* Animated Glow in Corner */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-neon-cyan/10 blur-[100px] animate-pulse" />
                    <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-neon-magenta/10 blur-[100px] animate-pulse" />

                    <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 uppercase tracking-tighter">
                        Vamos criar algo <span className="text-neon-cyan">Incrível?</span>
                    </h2>

                    <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto font-tech uppercase tracking-widest text-sm">
                        Deixe seu e-mail abaixo para iniciarmos o planejamento do seu próximo grande evento.
                    </p>

                    <form onSubmit={handleInitialSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                        <input
                            type="email"
                            required
                            placeholder="SEU E-MAIL"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full sm:w-auto px-6 py-4 bg-astro-black border border-white/10 text-white focus:outline-none focus:border-neon-cyan transition-colors font-tech text-xs tracking-widest sm:min-w-[300px]"
                        />
                        <button
                            type="submit"
                            className="group relative px-10 py-4 bg-neon-cyan text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300"
                        >
                            Iniciar Projeto
                        </button>
                    </form>
                </motion.div>
            </div>

            {/* Modal de Formulário Completo */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isSubmitting && setIsModalOpen(false)}
                            className="absolute inset-0 bg-astro-black/90 backdrop-blur-md"
                        />

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-2xl bg-hud-gray border border-neon-cyan/30 p-8 shadow-[0_0_50px_rgba(0,243,255,0.1)] overflow-hidden"
                        >
                            {!isSubmitting && !isSubmitted && (
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            )}

                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-20 h-20 bg-neon-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6"
                                    >
                                        <Send className="text-neon-cyan" size={32} />
                                    </motion.div>
                                    <h3 className="font-display text-2xl font-bold text-white mb-2 uppercase tracking-widest">Solicitação Enviada!</h3>
                                    <p className="text-white/60">Verifique sua caixa de entrada. analistasistemas@gmail.com receberá sua mensagem.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-8">
                                        <h3 className="font-display text-2xl font-bold text-white mb-2 uppercase tracking-widest">Detalhes do Projeto</h3>
                                        <p className="text-white/40 text-xs font-tech tracking-widest uppercase">E-mail registrado: {email}</p>
                                    </div>

                                    <form onSubmit={handleFullSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-tech text-white/40 uppercase tracking-widest block">Nome Completo</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                                <input
                                                    required
                                                    name="nome"
                                                    type="text"
                                                    value={formData.nome}
                                                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                                    className="w-full bg-astro-black border border-white/5 pl-10 pr-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                                                    placeholder="Seu nome"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-tech text-white/40 uppercase tracking-widest block">Tipo de Evento</label>
                                            <div className="relative">
                                                <PartyPopper className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                                <select
                                                    required
                                                    name="tipoEvento"
                                                    value={formData.tipoEvento}
                                                    onChange={(e) => setFormData({ ...formData, tipoEvento: e.target.value })}
                                                    className="w-full bg-astro-black border border-white/5 pl-10 pr-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors appearance-none"
                                                >
                                                    <option value="">Selecione...</option>
                                                    <option value="casamento">Casamento</option>
                                                    <option value="aniversario">Aniversário</option>
                                                    <option value="corporativo">Corporativo</option>
                                                    <option value="formatura">Formatura</option>
                                                    <option value="outro">Outro</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-tech text-white/40 uppercase tracking-widest block">Data Prevista</label>
                                            <div className="relative">
                                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                                <input
                                                    required
                                                    name="data"
                                                    type="date"
                                                    value={formData.data}
                                                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                                                    className="w-full bg-astro-black border border-white/5 pl-10 pr-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-tech text-white/40 uppercase tracking-widest block">Localidade</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                                <input
                                                    required
                                                    name="localidade"
                                                    type="text"
                                                    value={formData.localidade}
                                                    onChange={(e) => setFormData({ ...formData, localidade: e.target.value })}
                                                    className="w-full bg-astro-black border border-white/5 pl-10 pr-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors"
                                                    placeholder="Cidade / Bairro"
                                                />
                                            </div>
                                        </div>

                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-[10px] font-tech text-white/40 uppercase tracking-widest block">Conte-nos mais detalhes</label>
                                            <textarea
                                                name="detalhes"
                                                value={formData.detalhes}
                                                onChange={(e) => setFormData({ ...formData, detalhes: e.target.value })}
                                                className="w-full bg-astro-black border border-white/5 p-4 text-white focus:outline-none focus:border-neon-cyan transition-colors h-24 resize-none"
                                                placeholder="Qual será o tamanho da festa? Quais equipamentos você imagina?"
                                            />
                                        </div>

                                        <div className="md:col-span-2 pt-4">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full py-4 bg-neon-cyan text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="animate-spin" size={20} />
                                                        Enviando...
                                                    </>
                                                ) : (
                                                    'Enviar Solicitação'
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};
