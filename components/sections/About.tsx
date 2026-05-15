'use client';
import { motion } from 'framer-motion';
import { Building2, Landmark, TrendingUp } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="py-24 bg-slate-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 max-w-2xl"
                >
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Corporate Profile</h2>
                    <p className="mt-4 text-slate-600 leading-relaxed">
                        Incorporated on December 18, 2023, Triphan Healthcare is an active, unlisted private biotech startup.
                        We operate out of the Indian Institute of Technology (IIT BHU) campus in Varanasi, bridging academic excellence with commercial scalability.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-3">
                    {[
                        {
                            icon: Building2,
                            title: "Incubation",
                            desc: "Proudly incubated within the Ideation Innovation & Incubation (I-3) Foundation (I3F) at IIT (BHU)."
                        },
                        {
                            icon: Landmark,
                            title: "Funding & Backing",
                            desc: "Backed by the IIT BHU Seed Fund and honored with financial awards from the Global Alumni Association."
                        },
                        {
                            icon: TrendingUp,
                            title: "Financials",
                            desc: "Functioning with a paid-up capital of ₹1,00,000. Generated initial operational revenue in FY 2024-2025."
                        }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-slate-900">{item.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}