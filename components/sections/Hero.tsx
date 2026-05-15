'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-white">
            <div className="absolute inset-0 bg-[url('/bg.jpg')] bg-cover bg-center opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 to-white" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mx-auto max-w-4xl"
                >
                    <span className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                        IIT BHU Deep-Tech Spin-off
                    </span>
                    <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl">
                        Nano precision for a <span className="text-emerald-600">healthier humanity.</span>
                    </h1>
                    <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-600">
                        Pioneering 3–5 nanometre scale medicines to combat drug-resistant infections,
                        accelerate wound healing, and revolutionize targeted therapeutics.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <a href="#technology" className="group flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-emerald-700">
                            Explore Our Science <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                        <a href="#contact" className="rounded-full border border-slate-200 bg-white px-8 py-3.5 text-sm font-medium text-slate-700 transition-all hover:border-emerald-600 hover:text-emerald-600">
                            Partner with Us
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}