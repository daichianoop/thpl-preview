'use client';
import { motion } from 'framer-motion';
import { ShieldAlert, Dna, Activity } from 'lucide-react';

export default function Technology() {
    return (
        <section id="technology" className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Core Technology & Inventions</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-slate-600">
                        Translating over 18 granted patents by Prof. Pradip Paik into commercial healthcare solutions.
                    </p>
                </motion.div>

                <div className="grid gap-12 lg:grid-cols-3">
                    {[
                        {
                            icon: ShieldAlert,
                            title: "Antimicrobial Nanomedicines",
                            desc: "Inorganic-based nanomedicines measuring just 3–5 nanometres. Designed to treat ultra-aggressive, multi-drug-resistant bacterial and fungal infections. Maintains structural stability up to 200°C."
                        },
                        {
                            icon: Dna,
                            title: "Cancer Therapeutics",
                            desc: "Patented polymeric and carbon nanocapsules engineered for targeted delivery in breast and lung cancers. Utilizing specialized formulations derived from Azadirachta indica (Neem) seeds."
                        },
                        {
                            icon: Activity,
                            title: "Wound Care & Skincare",
                            desc: "Advanced formulations capitalizing on biomaterials to safely manage chronic wounds, quicken tissue regeneration, and provide daily essentials for skincare."
                        }
                    ].map((tech, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-3xl bg-slate-50 p-8 hover:bg-emerald-50 transition-colors"
                        >
                            <tech.icon className="mb-6 h-10 w-10 text-emerald-600" />
                            <h3 className="mb-4 text-xl font-bold text-slate-900">{tech.title}</h3>
                            <p className="text-sm leading-relaxed text-slate-600">{tech.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}