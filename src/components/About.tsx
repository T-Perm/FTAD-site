'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section id="about" className="relative py-32 bg-background overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative h-[500px] w-full rounded-2xl overflow-hidden glass group shadow-lg"
                    >
                        <div className="absolute inset-0 bg-black/0 z-10 group-hover:bg-black/10 transition-colors duration-500" />
                        <img
                            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop"
                            alt="Futuristic Car Concept"
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                        />

                        {/* Small decorative corner */}
                        <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg border border-black/10 shadow-sm">
                            <span className="text-accent text-xs font-mono font-bold">FTAD TYPE-01</span>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        <div className="inline-block px-3 py-1 mb-6 border border-accent/20 rounded-full bg-accent/5">
                            <span className="text-accent tracking-widest text-xs font-semibold uppercase">About Us</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black leading-tight">
                            Driving the <span className="text-accent">Evolution</span> <br />of Motion
                        </h2>

                        <div className="glass p-8 rounded-2xl border border-black/5 bg-white/50 backdrop-blur-xl relative shadow-sm">
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/10 rounded-full blur-2xl" />

                            <h3 className="text-xl font-semibold mb-4 text-black">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed mb-6 font-light">
                                At FTAD, we don't just design cars; we sculpt the future of mobility.
                                Our mission is to bridge the gap between human intuition and machine precision,
                                creating vehicles that sophisticated, sustainable, and undeniably powerful.
                            </p>
                            <p className="text-gray-600 leading-relaxed font-light">
                                Through advanced materials research and aerodynamic mastery, we are redefining what
                                is possible on the tarmac.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-3xl font-bold text-black mb-1">Aesthetics</h4>
                                <div className="h-1 w-12 bg-accent mb-2" />
                                <p className="text-sm text-gray-500">Uncompromised Beauty</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-black mb-1">Function</h4>
                                <div className="h-1 w-12 bg-gray-400 mb-2" />
                                <p className="text-sm text-gray-500">Peak Performance</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
