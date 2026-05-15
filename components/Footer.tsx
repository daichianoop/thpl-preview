import { MapPin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 py-16 text-slate-300">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-3">
                    <div>
                        <h3 className="mb-4 text-xl font-bold text-white">Triphan Healthcare</h3>
                        <p className="text-sm leading-relaxed text-slate-400">
                            Deep-tech biotech spin-off from IIT BHU, pioneering advanced nanomedicines for a healthier humanity.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Corporate Info</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li>CIN: U21001UP2023PTC194206</li>
                            <li>RoC: Kanpur, Uttar Pradesh</li>
                            <li>Incubation: I-3F, IIT BHU</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 shrink-0 text-emerald-500" />
                                <span>IIT BHU, Lanka, Varanasi,<br />Uttar Pradesh — 221005, India</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
                    © {new Date().getFullYear()} Triphan Healthcare Private Limited. All rights reserved.
                </div>
            </div>
        </footer>
    );
}