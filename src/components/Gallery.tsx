'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

const projects = [
    { id: 1, title: 'Concept Alpha', category: 'Aerodynamics', src: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?q=80&w=1000' },
    { id: 2, title: 'Project Beta', category: 'Materials', src: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1000' },
    { id: 3, title: 'Cyber Sedan', category: 'Design', src: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=1000' },
    { id: 4, title: 'Hyperion', category: 'Speed', src: 'https://images.unsplash.com/photo-1511527661048-7fe2b56e4773?q=80&w=1000' },
    { id: 5, title: 'Neon Rider', category: 'Urban', src: 'https://images.unsplash.com/photo-1614200187524-dc411c82b1ac?q=80&w=1000' },
    { id: 6, title: 'Vortex', category: 'Prototype', src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000' },
];

export default function Gallery() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const selectedProject = projects.find(p => p.id === selectedId);

    return (
        <section id="gallery" className="relative py-24 bg-background overflow-hidden relative">
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-accent/5 to-transparent skew-y-12 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Our Masterpieces</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        A glimpse into the future of automotive excellence. Click to explore the details.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <motion.div
                            layoutId={`card-container-${project.id}`}
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group glass border border-black/5 bg-white/50 shadow-sm hover:shadow-lg transition-shadow"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            <motion.img
                                layoutId={`card-image-${project.id}`}
                                src={project.src}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                            />
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                    <p className="text-accent text-sm">{project.category}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                            onClick={() => setSelectedId(null)}
                        >
                            <motion.div
                                layoutId={`card-container-${selectedId}`}
                                className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden relative shadow-2xl border border-white/20"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="relative aspect-[16/9] w-full">
                                    <motion.img
                                        layoutId={`card-image-${selectedId}`}
                                        src={selectedProject.src}
                                        alt={selectedProject.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        onClick={() => setSelectedId(null)}
                                        className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/70 transition text-white"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>

                                <div className="p-8">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                                        <div>
                                            <motion.h3
                                                initial={{ y: 20, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                transition={{ delay: 0.2 }}
                                                className="text-3xl font-bold text-black mb-2"
                                            >
                                                {selectedProject.title}
                                            </motion.h3>
                                            <motion.span
                                                initial={{ y: 20, opacity: 0 }}
                                                animate={{ y: 0, opacity: 1 }}
                                                transition={{ delay: 0.3 }}
                                                className="px-3 py-1 rounded-full border border-accent/20 text-black text-xs uppercase tracking-wider bg-accent/10 font-semibold"
                                            >
                                                {selectedProject.category}
                                            </motion.span>
                                        </div>
                                        <motion.button
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                            className="mt-4 md:mt-0 flex items-center gap-2 text-black hover:text-accent transition-colors font-medium"
                                        >
                                            View Case Study <ArrowRight size={16} /> {/* ArrowRight needs import */}
                                        </motion.button>
                                    </div>

                                    <motion.p
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="text-gray-600 leading-relaxed"
                                    >
                                        This conceptual design pushes the boundaries of {selectedProject.category.toLowerCase()} with state-of-the-art materials
                                        and a focus on user-centric interaction. Every curve is calculated for optimal performance.
                                    </motion.p>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

function ArrowRight({ size = 24, className = "" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    )
}
