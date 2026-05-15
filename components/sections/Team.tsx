'use client';
import {motion} from 'framer-motion';
import {ExternalLink} from 'lucide-react';

export default function Team() {
    const placeholderImg = "https://ik.imagekit.io/qjdw8wm8x/h3.jpg?updatedAt=1754458201257";

    const team = [
        {
            name: "Dr. Pradip Paik",
            role: "Founding Director & CEO",
            desc: "Professor, School of Biomedical Engineering, IIT BHU.",
            image: placeholderImg,
            profileUrl: "https://iitbhu.ac.in/dept/bme/people/paikbme" // Real link applied here
        },
        {
            name: "Sukanya Patra",
            role: "Director",
            desc: "Co-Founder and core researcher.",
            image: placeholderImg,
            profileUrl: "#" // Update this link when ready
        },
        {
            name: "Divya Pareek",
            role: "Director",
            desc: "Co-Founder and operational lead.",
            image: placeholderImg,
            profileUrl: "#" // Update this link when ready
        },
        {
            name: "Aniket D. Lokhande",
            role: "Director",
            desc: "Co-Founder.",
            image: placeholderImg,
            profileUrl: "#" // Update this link when ready
        },
        {
            name: "Gargi B. Saha",
            role: "Director",
            desc: "Co-Founder.",
            image: placeholderImg,
            profileUrl: "#" // Update this link when ready
        }
    ];

    return (
        <section id="team" className="py-24 bg-slate-900 text-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <motion.div
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.6}}
                    viewport={{once: true}}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold sm:text-4xl">Leadership Team</h2>
                    <p className="mt-4 text-slate-400 max-w-2xl">
                        A specialized group of researchers and professionals steering our vision from the lab to the
                        market.
                    </p>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{opacity: 0, y: 20}}
                            whileInView={{opacity: 1, y: 0}}
                            transition={{duration: 0.4, delay: i * 0.1}}
                            viewport={{once: true}}
                            className="rounded-xl border border-slate-800 bg-slate-800/50 p-4 flex items-center gap-4 transition-colors hover:bg-slate-800/80"
                        >
                            {/* Image container on the left */}
                            <div className="shrink-0 rounded-full p-1 border border-emerald-500/30 bg-emerald-500/10">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-16 h-16 rounded-full object-cover"
                                />
                            </div>

                            {/* Text content on the right */}
                            <div className="min-w-0 flex-1">
                                <h3 className="text-base font-semibold text-white truncate">{member.name}
                                    <a
                                    href={member.profileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 mt-2.5 text-[11px] font-medium text-slate-300 hover:text-emerald-400 transition-colors w-max"
                                >
                                    <ExternalLink className="w-4 h-4 mx-2"/>
                                    </a>
                                </h3>
                                <p className="mt-0.5 text-xs font-medium text-emerald-400 truncate">{member.role}</p>
                                <p className="mt-1 text-xs text-slate-400 leading-snug line-clamp-2"
                                   title={member.desc}>
                                    {member.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}