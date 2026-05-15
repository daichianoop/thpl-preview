'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (!res.ok) throw new Error();
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-24 bg-slate-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Get in Touch</h2>
                    <p className="mt-4 text-slate-600">Reach out for collaborations, investment opportunities, or general inquiries.</p>
                </motion.div>

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                    >
                        {status === 'success' ? (
                            <div className="flex h-full flex-col items-center justify-center rounded-xl bg-emerald-50 p-6 text-center text-emerald-800 border border-emerald-100">
                                <h3 className="text-lg font-bold mb-2">Message Sent Successfully!</h3>
                                <p className="text-sm mb-6">We will get back to you shortly.</p>
                                <button onClick={() => setStatus('idle')} className="text-sm font-semibold text-emerald-600 underline">Send another message</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                        <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                        <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                                    <input type="text" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                    <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full resize-none rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"></textarea>
                                </div>

                                {status === 'error' && <p className="text-sm text-red-600">Failed to send message. Please try again.</p>}

                                <button disabled={status === 'loading'} type="submit" className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-70">
                                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* Location & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                    >
                        <div className="p-8 pb-6">
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Our Headquarters</h3>
                            <div className="flex items-start gap-4 text-slate-600">
                                <MapPin className="mt-1 h-6 w-6 shrink-0 text-emerald-600" />
                                <div>
                                    <p className="font-medium text-slate-900">Triphan Healthcare Pvt. Ltd.</p>
                                    <p className="text-sm leading-relaxed mt-1">
                                        Ideation Innovation & Incubation (I-3) Foundation<br />
                                        Indian Institute of Technology (IIT BHU)<br />
                                        Lanka, Varanasi, Uttar Pradesh — 221005, India
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Google Maps Embed */}
                        <div className="h-64 w-full flex-1 bg-slate-100">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2643639900807!2d82.9943614!3d25.261690899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e31806b67c029%3A0xade094ba7a8c7102!2sSchool%20Of%20Biomedical%20Engineering%2C%20IIT%20BHU!5e0!3m2!1sen!2sin!4v1778837012712!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Triphan Healthcare Location"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}