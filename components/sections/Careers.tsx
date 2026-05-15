'use client';
import { motion } from 'framer-motion';
import { Microscope } from 'lucide-react';

export default function Careers() {
    return (
        <section id="careers" className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-emerald-100 bg-emerald-50 p-8 md:p-12 lg:flex lg:items-center lg:justify-between"
                >
                    <div className="lg:max-w-2xl">
                        <h2 className="text-3xl font-bold text-slate-900">Join the Mission</h2>
                        <p className="mt-4 text-slate-600 leading-relaxed">
                            We are actively scaling up our scientific team at our Varanasi campus lab.
                            We are specifically seeking a full-time <strong>Research Scientist</strong> with an M.Pharm degree and technical expertise in pharmacokinetics, pharmacodynamics, stability studies, and animal handling.
                        </p>
                    </div>
                    <div className="mt-8 lg:mt-0 lg:shrink-0">
                        <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
                            <Microscope className="h-4 w-4" /> Apply Now
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}