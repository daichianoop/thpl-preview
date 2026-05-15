'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
    {
        src: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1600&q=80",
        title: "Advanced Nanomedicine Lab",
        subtitle: "State-of-the-art synthesis and characterization at IIT BHU."
    },
    {
        src: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1600&q=80",
        title: "Polymeric Nanocapsules",
        subtitle: "Targeted delivery systems engineered for precision."
    },
    {
        src: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1600&q=80",
        title: "Clinical Efficacy",
        subtitle: "Combating multi-drug-resistant pathogens."
    }
];

export default function Media() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    // Auto-play for the slider
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const slideVariants = {
        enter: (dir: number) => ({ x: dir > 0 ? 800 : -800, opacity: 0 }),
        center: { zIndex: 1, x: 0, opacity: 1 },
        exit: (dir: number) => ({ zIndex: 0, x: dir < 0 ? 800 : -800, opacity: 0 })
    };

    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <section id="media" className="py-20 md:py-24 bg-slate-900 text-white overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* --- PART 1: VIDEO EMBED --- */}
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
            <span className="mb-4 inline-block rounded-full bg-emerald-900/50 px-4 py-1.5 text-xs font-semibold tracking-widest text-emerald-400 uppercase border border-emerald-800">
              Founder&#39;s Vision
            </span>
                        <h2 className="text-3xl font-bold sm:text-4xl mb-6">
                            Translating research into real-world impact.
                        </h2>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            Hear directly from our Founder and CEO, Prof. Pradip Paik, as he details the journey of Triphan Healthcare. Discover how our patented 3–5 nanometre scale innovations are being engineered to defeat ultra-aggressive, multi-drug-resistant pathogens.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative w-full overflow-hidden rounded-3xl border border-slate-700 bg-slate-800 shadow-2xl"
                    >
                        <div className="relative pb-[56.25%] h-0">
                            <iframe
                                src="https://www.youtube.com/embed/IwYC34sCmJ8"
                                title="Triphan Founder and CEO Pradip Paik"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="absolute top-0 left-0 w-full h-full border-0"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* --- PART 2: GALLERY SLIDER --- */}
                <div className="border-t border-slate-800 pt-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-white">Laboratory Showcase</h3>
                            <p className="mt-1 text-sm text-slate-400 max-w-xl">A glimpse into our research facilities and nanoscale architecture.</p>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={prevSlide} className="p-2 rounded-full bg-slate-800 text-white hover:bg-emerald-600 transition-colors">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button onClick={nextSlide} className="p-2 rounded-full bg-slate-800 text-white hover:bg-emerald-600 transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Compact Slider */}
                    <div className="relative h-[250px] sm:h-[320px] lg:h-[450px] w-full rounded-2xl overflow-hidden bg-slate-800 shadow-xl border border-slate-700/50">
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={images[currentIndex].src}
                                    alt={images[currentIndex].title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

                                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                                    <motion.h3
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-xl md:text-2xl font-bold text-white mb-1"
                                    >
                                        {images[currentIndex].title}
                                    </motion.h3>
                                    <motion.p
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-emerald-400 text-xs sm:text-sm font-medium"
                                    >
                                        {images[currentIndex].subtitle}
                                    </motion.p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Slider Dots */}
                        <div className="absolute top-4 right-5 flex gap-1.5 z-10">
                            {images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setDirection(idx > currentIndex ? 1 : -1);
                                        setCurrentIndex(idx);
                                    }}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-emerald-500' : 'w-3 bg-white/30 hover:bg-white/50'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}