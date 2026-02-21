'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Send, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="relative py-24 bg-background">
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Get in Touch</h2>
                    <p className="text-gray-600 max-w-xl mx-auto">
                        Ready to start your next project? We are looking forward to hearing from you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-black mb-8">Connect with Us</h3>
                        <ul className="space-y-6 mb-12">
                            <li className="flex items-start gap-4 text-gray-600">
                                <div className="p-3 bg-black/5 rounded-lg border border-black/5 text-accent">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h4 className="text-black font-semibold">Email</h4>
                                    <p>contact@ftad.design</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4 text-gray-600">
                                <div className="p-3 bg-black/5 rounded-lg border border-black/5 text-accent">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h4 className="text-black font-semibold">Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4 text-gray-600">
                                <div className="p-3 bg-black/5 rounded-lg border border-black/5 text-accent">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 className="text-black font-semibold">Location</h4>
                                    <p>123 Innovation Blvd, Tech City, TC 90210</p>
                                </div>
                            </li>
                        </ul>

                        <div className="flex gap-4">
                            {[Github, Instagram, Linkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="p-3 bg-black/5 border border-black/10 rounded-full text-gray-600 hover:text-black hover:border-accent hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="glass p-8 rounded-2xl border border-black/10 bg-white/50 shadow-sm"
                    >
                        <form className="space-y-6">
                            <FloatingInput
                                id="name"
                                label="Name"
                                value={formState.name}
                                onChange={handleChange}
                            />
                            <FloatingInput
                                id="email"
                                label="Email"
                                type="email"
                                value={formState.email}
                                onChange={handleChange}
                            />
                            <div className="relative pt-4">
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    value={formState.message}
                                    onChange={handleChange}
                                    className="peer w-full bg-transparent border-b border-gray-300 py-2 text-black focus:outline-none focus:border-accent transition-colors resize-none placeholder-transparent"
                                    placeholder="Message"
                                />
                                <label
                                    htmlFor="message"
                                    className={`absolute left-0 transition-all duration-300 pointer-events-none
                     ${formState.message ? '-top-2 text-xs text-accent font-bold' : 'top-4 text-gray-500 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent peer-focus:font-bold'}
                   `}
                                >
                                    Message
                                </label>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 bg-accent text-white font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-shadow flex items-center justify-center gap-2 mt-4"
                            >
                                Send Message <Send size={18} />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function FloatingInput({ id, label, value, onChange, type = "text" }: { id: string, label: string, value: string, onChange: any, type?: string }) {
    return (
        <div className="relative pt-4">
            <input
                type={type}
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className="peer w-full bg-transparent border-b border-gray-300 py-2 text-black focus:outline-none focus:border-accent transition-colors placeholder-transparent"
                placeholder={label}
            />
            <label
                htmlFor={id}
                className={`absolute left-0 transition-all duration-300 pointer-events-none
          ${value ? '-top-2 text-xs text-accent font-bold' : 'top-4 text-gray-500 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent peer-focus:font-bold'}
        `}
            >
                {label}
            </label>
        </div>
    );
}
